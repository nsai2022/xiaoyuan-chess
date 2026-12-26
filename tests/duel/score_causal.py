"""Analysis-only strict event matching, not the game planner.

Natural event streams retain causal IDs. No synthetic event creation, score
weights or game changes. Two variants reflect the agreed 32-round fixture
(second BF before arm sever) versus a literal post-sever BF before regen.
"""
import argparse,bisect,collections,json
from score_maneuver import validate_capture_maneuver,schema_complete
from pathlib import Path

DOMAIN=('void','voidReverse','voidMini')
STAGES=('opening','five_actual_clashes','domain_stances','simultaneous_collapse','fifth_delay_rescue',
        'both_locked','visible_wheel','loop_black_flash','trio','arm_sever','new_bf_arm_regen',
        'space_learned','blue_not_red_adapted','agito_blue_death','linked_chanted_capture_fusion',
        'maho_fusion_death','valid_winner')

def score(match):
    events=sorted(match['events'],key=lambda e:e['seq'])
    by=collections.defaultdict(list)
    for e in events:by[e['kind']].append(e)
    casts=by['cast']; states=by['state']; hits=[h for h in by['hit'] if h.get('lost',0)>0]
    sseq=[s['seq'] for s in states]
    ids={}
    for s in states:
        for u in s.get('units',[]):ids[u['id']]=u['ut']
    gid=next((i for i,u in ids.items() if u=='gojo'),None)
    sid=next((i for i,u in ids.items() if u=='sukuna'),None)
    def unit(s,who):return next((u for u in (s or {}).get('units',[]) if u.get('ut')==who),None) or {}
    def prev(q): i=bisect.bisect_left(sseq,q['seq']);return states[i-1] if i else None
    def after(q): i=bisect.bisect_right(sseq,q['seq']);return states[i] if i<len(states) else None
    def one_action(a,b):return a.get('rnd')==b.get('rnd') and a.get('turn')==b.get('turn') and a.get('t')==b.get('t') and a.get('t') is not None
    def mob(s,kind):return [a for a in (s or {}).get('mob',[]) if a.get('sk')==kind and a.get('hp',0)>0]
    def p(q):return {'seq':q['seq'],'rnd':q.get('rnd')} if q else None
    def cast_of(k,who):return [q for q in casts if q.get('actor')==who and q.get('skill')==k]
    def alive_pair(s):return bool(unit(s,'gojo').get('hp',0)>0 and unit(s,'sukuna').get('hp',0)>0)
    # Deployment episodes count only actual successful activation. A simultaneous
    # presence of two domains without observed interaction is broad, not strict.
    episodes=[]; ep=None
    for b in by['domainBeat']:
        d={q.get('id') for q in b.get('deploy',[]) if q.get('active') is True}
        if gid in d and gid is not None:
            pre=unit(prev(b),'gojo')
            stance=pre.get('pending')
            if stance not in DOMAIN:
                c=next((q for q in reversed(casts) if q['seq']<b['seq'] and q.get('actor')=='gojo' and q.get('skill') in DOMAIN),None)
                stance=c.get('skill') if c else None
            ep={'deploy':b['seq'],'round':b['rnd'],'stance':stance,'coexist':False,'actual':False,'shell':False,'simul':[],'delay':[],'rescue':[],'ordered_delay_rescue':[],'end':None}
            episodes.append(ep)
        if ep is None:continue
        gu=next((u for u in b.get('units',[]) if u.get('id')==gid),{})
        su=next((u for u in b.get('units',[]) if u.get('id')==sid),{})
        before=prev(b)
        gactive=gid in d or bool(gu.get('zone')) or bool(unit(before,'gojo').get('zone'))
        sactive=sid in d or bool(su.get('zone')) or bool(unit(before,'sukuna').get('zone'))
        co=gactive and sactive
        shell=any(q.get('source')==sid and q.get('target')==gid and q.get('amount',0)>0 for q in b.get('shell',[]))
        delay=(gid in d and sid in d and b.get('delay') and b['delay'].get('fastId')==gid and b['delay'].get('slowId')==sid
               and any(q.get('source')==gid and q.get('target')==sid and q.get('kind')=='void' and q.get('delay') is True and q.get('actual',0)>0 for q in b.get('damage',[])))
        collapsed={q.get('id') for q in b.get('collapse',[]) if not q.get('expired')}
        simultaneous=co and gid in collapsed and sid in collapsed
        rescue=any(q.get('owner')==sid and q.get('zoneOwner')==gid and q.get('target')==gid for q in b.get('rescue',[])) and any(q.get('id')==gid and q.get('rescue') is True for q in b.get('collapse',[]))
        ep['coexist']|=co
        # Shell pressure and same-dual-declaration lead actually interact. A
        # same-beat non-expiry double collapse also confirms a concurrent contest.
        ep['actual']|=bool(shell or delay or simultaneous)
        ep['shell']|=shell
        if simultaneous:ep['simul'].append(p(b))
        if delay:ep['delay'].append(p(b))
        if rescue:
            ep['rescue'].append(p(b))
            for lead in ep['delay']:
                if lead['seq']<=b['seq']:ep['ordered_delay_rescue'].append({'lead':lead,'rescue':p(b)})
        if gid in {q.get('id') for q in b.get('collapse',[])} or not gactive:
            ep['end']=b['seq'];ep=None
    cl=[e for e in episodes if e['actual']]
    opens=[]
    for h in hits:
        if h.get('actor')!='gojo' or h.get('target')!='sukuna' or h.get('skill')!='chant' or h.get('rnd')!=1:continue
        for c in cast_of('chant','gojo'):
            if c.get('rnd')!=1 or not c.get('veiled') or c.get('prepared') is not True or not one_action(c,h) or c['seq']>=h['seq']:continue
            for q in cast_of('prep','gojo'):
                if q.get('rnd')==1 and (q.get('prepTarget')=='chant' or q.get('out')=='chant') and q['seq']<c['seq']:
                    opens.append({'prep':p(q),'cast':p(c),'hit':p(h)})
    locks=[st for st in states if alive_pair(st) and all(unit(st,x).get('brain',0)>=5 for x in ('gojo','sukuna'))]
    reveals=[];was=False
    for st in states:
        su=unit(st,'sukuna');vis=bool(su.get('reveal') and not su.get('hidden') and su.get('wheel'))
        if vis and not was:
            c=next((q for q in reversed(cast_of('revealWheel','sukuna')) if q['seq']<st['seq'] and after(q) is st),None)
            if c:reveals.append({'cast':c,'state':st})
        was=vis
    # Each BF must be a positive actual hit AND an independent state counter
    # increment; multiple hit records from one BF share the after snapshot.
    bfs=[];seen=set()
    for h in hits:
        if h.get('actor')!='gojo' or h.get('skill')!='黑闪':continue
        a,b=unit(prev(h),'gojo'),unit(after(h),'gojo');n=after(h)
        if n and a and b and b.get('bf',0)>a.get('bf',0) and n['seq'] not in seen:
            seen.add(n['seq']);bfs.append(h)
    pairs=[]
    for l in hits:
        if l.get('actor')!='gojo' or l.get('target')!='sukuna' or l.get('skill')!='redLoop':continue
        for b in bfs:
            if b.get('target')=='sukuna' and l['seq']<b['seq'] and l['rnd']<=b['rnd']<=l['rnd']+1:pairs.append((l,b))
    trios=[];seen_pairs=set()
    for st in states:
        now={(m['id'],a['id']) for m in mob(st,'mahoraga') for a in mob(st,'agito')} if alive_pair(st) else set()
        for pair in sorted(now-seen_pairs):trios.append((st,*pair))
        seen_pairs|=now
    arms=[]
    for a in by['spaceArm']:
        if a.get('actor')!='mahoraga' or a.get('targetId')!=gid or not a.get('severed') or a.get('landed',0)<a.get('threshold',float('inf')):continue
        before=unit(prev(a),'gojo');post=unit(after(a),'gojo')
        if not before or not post or before.get('arm') is not False or post.get('arm') is not True:continue
        for h in hits:
            if h.get('actor')=='mahoraga' and h.get('targetId')==gid and h.get('skill')=='adapted' and h['seq']<=a['seq'] and one_action(h,a) and h['lost']==a['landed'] and h.get('arm') is True:
                arms.append((a,h))
    regens=[]
    for c in cast_of('heal','gojo'):
        b=unit(prev(c),'gojo');a=unit(after(c),'gojo')
        if b.get('arm') is True and a.get('arm') is False and c.get('cost',0)>0 and a.get('hp',0)>=b.get('hp',0):
            regens.append((c,after(c)))
    learns=[]
    for c in cast_of('observeSpace','sukuna'):
        if unit(prev(c),'sukuna').get('ready') is not False or unit(after(c),'sukuna').get('ready') is not True:continue
        for h in hits:
            if h['seq']<c['seq'] and h.get('actor')=='mahoraga' and h.get('skill')=='adapted' and h.get('targetId')==gid and any(m['id']==h.get('srcId') and m.get('stage',0)>=2 for m in mob(prev(h),'mahoraga')):
                learns.append((h,c))
    adaptations=[s for s in states if unit(s,'sukuna').get('adapt',{}).get('blue',0)>=2 and unit(s,'sukuna').get('adapt',{}).get('red',0)<2]
    agito=[]
    for d in by['shikiDeath']:
        if d.get('sk')!='agito' or d.get('ownerId')!=sid:continue
        for h in hits:
            if h.get('actor')=='gojo' and h.get('skill')=='blue' and h.get('targetId')==d.get('id') and h.get('hp')==0 and one_action(h,d):
                agito.append((d,h))
    links=[]
    for f in by['fusion']:
        if not f.get('chanted') or f.get('blueId') is None or f.get('redId') is None:continue
        for w in by['water']:
            if not (w.get('intercepted') is True and w.get('actor')=='sukuna' and w.get('hitKind')=='orb' and w.get('orbOwnerId')==gid and w.get('targetOwnerId')==gid and w.get('targetOrbKind')=='red' and w.get('shotId') is not None and w.get('orbId')==f['blueId'] and w.get('targetOrbId')==f['redId'] and w['seq']<f['seq'] and one_action(w,f)):continue
            boosts=[c for c in cast_of('blueChantBoost','gojo') if c.get('targetOrbId')==f['blueId'] and c.get('rnd')==w['rnd'] and c['seq']<w['seq'] and c.get('cost',0)>0 and (unit(prev(c),'gojo').get('red') or [None])[0]==f['redId'] and any(o[0]==f['blueId'] for o in unit(prev(c),'gojo').get('bo',[]))]
            launches=[c for c in cast_of('water','sukuna') if c.get('targetOrbId')==f['redId'] and c['seq']<w['seq'] and c.get('cost',0)>0]
            reserves=[c for c in cast_of('reservePurpleChant','gojo') if c.get('targetOrbId')==f['blueId'] and c['seq']<f['seq'] and c.get('cost',0)>0
                and (unit(prev(c),'gojo').get('red') or [None])[0]==f['redId']]
            for boost in boosts:
                for release in launches:
                    if release['seq']>=boost['seq'] or release['rnd'] not in (w['rnd'],w['rnd']-1):continue
                    if sum(q['rnd'] in (w['rnd'],w['rnd']-1) for q in launches)!=1:continue
                    for reserve in reserves:links.append((release,boost,reserve,w,f))
    maho_dead=[]
    for d in by['shikiDeath']:
        if d.get('sk')!='mahoraga' or d.get('ownerId')!=sid:continue
        for h in hits:
            if h.get('actor')!='gojo' or h.get('targetId')!=d.get('id') or h.get('skill')!='burst2' or h.get('hp')!=0 or not one_action(h,d):continue
            for f in by['fusion']:
                if one_action(h,f) and any(q.get('id')==d['id'] and q.get('lost',0)>0 for q in f.get('hits',[])):maho_dead.append((d,h,f))
    winners=[]
    winner=match.get('win')
    target='sukuna' if winner=='gojo' else 'gojo'
    for h in hits:
        if winner not in ('gojo','sukuna') or h.get('actor')!=winner or h.get('target')!=target or h.get('hp')!=0:continue
        if not any(d.get('actor')==target and d.get('id')==h.get('targetId') and one_action(d,h) for d in by['death']):continue
        if unit(after(h),target).get('hp',0)>0 or not states or unit(states[-1],winner).get('hp',0)<=0 or unit(states[-1],target).get('hp',0)>0:continue
        if winner=='gojo': winners.append((h,None));continue
        vows=cast_of('worldVow','sukuna')
        if vows and h.get('skill')=='world' and one_action(vows[0],h) and vows[0]['seq']<h['seq'] and not any(c['seq']<vows[0]['seq'] for c in cast_of('world','sukuna')):winners.append((h,vows[0]))
    # Independently report observable coverage, not an ordered score.
    broad={'opening':bool(opens),'five_actual_clashes':len(cl)==5,'domain_stances':any(x['stance']=='voidReverse' for x in cl) and any(x['stance']=='voidMini' for x in cl),
           'simultaneous_collapse':any(x['simul'] for x in cl),'any_delay':any(x['delay'] for x in cl),'any_exact_episode_rescue':any(x['ordered_delay_rescue'] for x in cl),
           'fifth_delay_rescue':len(cl)==5 and bool(cl[4]['ordered_delay_rescue']),'both_locked':bool(locks),'visible_wheel':bool(reveals),'visible_wheel_after_lock':any(s['seq']<r['cast']['seq'] for s in locks for r in reveals),
           'loop_black_flash_local':bool(pairs),'trio':bool(trios),'arm_sever':bool(arms),'paid_arm_regen':bool(regens),'space_learned':bool(learns),
           'blue_not_red_adapted':bool(adaptations),'agito_blue_death':bool(agito),'any_water_capture':any(w.get('intercepted') for w in by['water']),
           'any_chanted_fusion':any(f.get('chanted') for f in by['fusion']),'linked_chanted_capture_fusion':bool(links),'maho_fusion_death':bool(maho_dead),'valid_winner':bool(winners)}
    linked_maneuvers=[]
    for launch,boost,reserve,water,fusion in links:
        affected={q.get('id') for q in fusion.get('hits',[]) if q.get('lost',0)>0}
        mids={m['id'] for st in states if st['seq']<fusion['seq'] for m in mob(st,'mahoraga') if m['id'] in affected}
        for mid in sorted(mids) or [None]:
            linked_maneuvers.append({'shotId':water['shotId'],'blueId':fusion['blueId'],'redId':fusion['redId'],'mahoId':mid,
                                     'evidence':validate_capture_maneuver(events,launch,boost,water,fusion,mid)})
    results={}
    for variant in ('agreed32','post_sever_bf'):
        best={};pre_endings=[];target15_proofs=[]
        def keep(chain):
            nonlocal best
            if len(chain)>len(best):best=chain.copy()
        def push(chain,key,value):
            q={**chain,key:value};keep(q);return q
        # Enumerate valid candidate tuples, not first-event greedy selection.
        # At each prefix keep exact next-stage blocker and evidence.
        for opening in opens:
            c0=push({},'opening',opening)
            if len(cl)!=5 or opening['hit']['seq']>=cl[0]['deploy']:continue
            c1=push(c0,'five_actual_clashes',[x['deploy'] for x in cl])
            if [x['stance'] for x in cl[:4]]!=['void','voidReverse','voidMini','voidMini']:continue
            c2=push(c1,'domain_stances',[x['stance'] for x in cl])
            if not cl[2]['simul'] or not cl[3]['simul']:continue
            c3=push(c2,'simultaneous_collapse',[cl[2]['simul'],cl[3]['simul']])
            for dr in cl[4]['ordered_delay_rescue']:
              c4=push(c3,'fifth_delay_rescue',dr);cutoff=dr['rescue']['seq']
              for rev in reveals[:1]:
                # Before the first genuine visible wheel transition, both
                # actual brains must already have reached the default lock.
                lk=next((s for s in locks if cutoff<s['seq']<rev['cast']['seq']),None)
                if not lk:continue
                c5=push(c4,'both_locked',p(lk));c6=push(c5,'visible_wheel',p(rev['state']))
                for loop,bf in pairs:
                  if loop['seq']<=rev['state']['seq']:continue
                  c7=push(c6,'loop_black_flash',{'loop':p(loop),'bf':p(bf)})
                  for trio,mid,aid in trios:
                    if trio['seq']<=bf['seq'] or trio['seq']!=trios[0][0]['seq']:continue
                    c8=push(c7,'trio',{'state':p(trio),'mahoId':mid,'agitoId':aid})
                    for arm,ah in arms:
                      if arm['seq']<=trio['seq'] or ah.get('srcId')!=mid or not any(m['id']==mid and m.get('stage',0)>=2 for m in mob(prev(ah),'mahoraga')) or not any(a['id']==aid for a in mob(prev(ah),'agito')):continue
                      c9=push(c8,'arm_sever',{'event':p(arm),'hit':p(ah)})
                      for heal,restored in regens:
                        if heal['seq']<=arm['seq']:continue
                        # No prior reattachment then second, unrelated amputation.
                        if any(arm['seq']<s['seq']<heal['seq'] and unit(s,'gojo').get('arm') is False for s in states):continue
                        second=[b for b in bfs if trio['seq']<b['seq']<heal['seq'] and ((variant=='post_sever_bf' and arm['seq']<b['seq']) or (variant=='agreed32' and b['seq']<arm['seq'] and b.get('targetId')==aid))]
                        for b in second:
                          c10=push(c9,'new_bf_arm_regen',{'bf':p(b),'heal':p(heal),'restored':p(restored)})
                          for demo,learn in learns:
                            if demo['seq']<=trio['seq'] or demo.get('srcId')!=mid:continue
                            c11=push(c10,'space_learned',{'demo':p(demo),'learn':p(learn)})
                            for ad in adaptations:
                              if ad['seq']<=trio['seq']:continue
                              c12=push(c11,'blue_not_red_adapted',p(ad))
                              for adead,ahit in agito:
                                if adead.get('id')!=aid or ahit['seq']<=arm['seq'] or ad['seq']<=ahit['seq']:continue
                                c13=push(c12,'agito_blue_death',{'death':p(adead),'hit':p(ahit)})
                                for launch,boost,reserve,water,fusion in links:
                                  if min(launch['seq'],reserve['seq'])<=max(restored['seq'],ahit['seq'],ad['seq'],learn['seq']):continue
                                  c14=push(c13,'linked_chanted_capture_fusion',{'launch':p(launch),'boost':p(boost),'reserve':p(reserve),'water':p(water),'fusion':p(fusion),'shotId':water['shotId'],'blueId':fusion['blueId'],'redId':fusion['redId']})
                                  # Revised user target: exact final maneuver independent of any
                                  # resulting damage, deaths, match ending or winner.
                                  maneuver=validate_capture_maneuver(events,launch,boost,water,fusion,mid)
                                  target15_proof={'matched':c14,'maneuver':maneuver}
                                  if target15_proof not in target15_proofs:target15_proofs.append(target15_proof)
                                  for d,h,f in maho_dead:
                                    if d.get('id')!=mid or f is not fusion or d['seq']<=adead['seq']:continue
                                    c15=push(c14,'maho_fusion_death',{'death':p(d),'hit':p(h)})
                                    proof={'matched':c15,'maneuver':maneuver}
                                    if proof not in pre_endings:pre_endings.append(proof)
                                    for win,vow in winners:
                                      if match.get('error') or win['seq']<fusion['seq'] and not one_action(win,fusion):continue
                                      if vow and vow['seq']<=fusion['seq']:continue
                                      push(c15,'valid_winner',{'winner':winner,'hit':p(win),'first_vow':p(vow)})
        # If no wheel comes after a lock, report lock stage correctly.
        if len(best)==5:
            cutoff=best['fifth_delay_rescue']['rescue']['seq']
            lk=next((s for s in locks if s['seq']>cutoff),None)
            if lk:keep({**best,'both_locked':p(lk)})
        target15_full=any(q['maneuver']['status']=='verified' for q in target15_proofs) and not match.get('error')
        target15_core=bool(target15_proofs) and not match.get('error')
        target15_length=15 if target15_full else min(14,len(best))
        results[variant]={'target15':{'prefix_length':target15_length,'complete':bool(target15_full),'core_linked_fusion':bool(target15_core),
                                     'next_missing':None if target15_full else STAGES[target15_length],
                                     'evidence':target15_proofs},
                          'strict':len(best)==len(STAGES),'prefix_length':len(best),'matched':best,
                          'next_missing':STAGES[len(best)] if len(best)<len(STAGES) else None,'unmatched_suffix':list(STAGES[len(best):]),
                          'preending_core':bool(pre_endings) and not match.get('error'),'preending_full':any(p['maneuver']['status']=='verified' for p in pre_endings) and not match.get('error'),
                          'preending_unobservable':bool(pre_endings) and not match.get('error') and not schema_complete(events),'preending_evidence':pre_endings}
    return {'seed':match.get('seed'),'win':winner,'round':match.get('round'),'error':match.get('error'),'episodes':episodes,
            'actual_clashes':len(cl),'coexist_episodes':sum(e['coexist'] for e in episodes),'coverage':broad,'independent_missing':[k for k,v in broad.items() if not v],
            'local_loop_bf_pairs':[{'loop':p(a),'bf':p(b)} for a,b in pairs],
            'evidence_schema_complete':schema_complete(events),'linked_maneuvers':linked_maneuvers,'variants':results}

def main():
    ap=argparse.ArgumentParser();ap.add_argument('files',nargs='+');ap.add_argument('--out',type=Path);a=ap.parse_args()
    records=[score(json.loads(l)) for file in a.files for l in Path(file).read_text().splitlines() if l.strip()]
    summary={'games':len(records),'unique_seeds':len({r['seed'] for r in records}),'strict':{v:sum(r['variants'][v]['strict'] for r in records) for v in ('agreed32','post_sever_bf')},
      'target15_complete':{v:sum(r['variants'][v]['target15']['complete'] for r in records) for v in ('agreed32','post_sever_bf')},
      'target15_core_linked':{v:sum(r['variants'][v]['target15']['core_linked_fusion'] for r in records) for v in ('agreed32','post_sever_bf')},
      'target15_prefix_histograms':{v:dict(collections.Counter(r['variants'][v]['target15']['prefix_length'] for r in records)) for v in ('agreed32','post_sever_bf')},
      'preending_core':{v:sum(r['variants'][v]['preending_core'] for r in records) for v in ('agreed32','post_sever_bf')},
      'preending_full':{v:sum(r['variants'][v]['preending_full'] for r in records) for v in ('agreed32','post_sever_bf')},
      'preending_unobservable':{v:sum(r['variants'][v]['preending_unobservable'] for r in records) for v in ('agreed32','post_sever_bf')},
      'maneuver_schema_games':sum(r['evidence_schema_complete'] for r in records),
      'coverage_counts':{k:sum(r['coverage'][k] for r in records) for k in records[0]['coverage']} if records else {},
      'prefix_histograms':{v:dict(collections.Counter(r['variants'][v]['prefix_length'] for r in records)) for v in ('agreed32','post_sever_bf')},
      'next_missing_counts':{v:dict(collections.Counter(r['variants'][v]['next_missing'] for r in records)) for v in ('agreed32','post_sever_bf')}}
    print(json.dumps(summary,ensure_ascii=False,indent=2))
    if a.out:a.out.write_text(json.dumps({'summary':summary,'records':records},ensure_ascii=False,indent=2))
if __name__=='__main__':main()
