"""Exact final pre-ending maneuver evidence; tri-state on missing log schema.
No synthetic successes or intent-as-execution. Used by score_causal.py."""
import math

REQUIRED={'blueMoveSuccess','shikiActionSuccess','knockbackActual','reinforceAccepted'}
def schema_complete(events):
    return any(e.get('kind')=='evidenceSchema' and e.get('version')==1 and REQUIRED<=set(e.get('channels',[])) for e in events)
def has_point(q):return isinstance(q,dict) and isinstance(q.get('c'),(float,int)) and isinstance(q.get('r'),(float,int))
def pos_eq(a,b):return has_point(a) and has_point(b) and a['c']==b['c'] and a['r']==b['r']
def dist(a,b):return math.hypot(a['c']-b['c'],a['r']-b['r']) if has_point(a) and has_point(b) else math.inf
def same_action(a,b):return a.get('t') is not None and all(a.get(k)==b.get(k) for k in ('t','rnd','turn'))
def mark(e):return {'seq':e['seq'],'rnd':e['rnd']} if e else None
def validate_capture_maneuver(events,launch,boost,water,fusion,maho_id,break_range=2):
    """Prove the exact *same* capture chain and spent live Maho's displacement.
    This analysis is compatible with variable positions/round numbers, not a
    script of the spec's coordinates. Default break_range is stock .25 value.
    """
    if not schema_complete(events):
        return {'status':'unobservable','reason':'legacy stream has no successful AP/CE/knockback/independent shiki action evidence'}
    bid=fusion.get('blueId');g=water.get('orbOwnerId');anchor=fusion.get('center')
    if bid is None or g is None or not has_point(anchor):
        return {'status':'failed','reason':'missing real anchor identity/geometry'}
    blue_moves=[];shiki=[];pushes=[];accepted=[]
    for e in events:
        k=e.get('kind');q=e['seq']
        if k=='blueMoveSuccess' and launch['seq']<q<boost['seq'] and e.get('rnd')==water['rnd'] and e.get('turn')==water.get('turn') and e.get('id')==g and e.get('actor')=='gojo' and e.get('targetId')==g and e.get('orbId')==bid:
            if e.get('free') is True and e.get('targets')==1 and e.get('cost',0)>0 and e.get('apBefore') is not None and e.get('apBefore')==e.get('apAfter') and e.get('actsBefore') is not None and e.get('actsBefore')==e.get('actsAfter') and e.get('ceBefore',-1)-e.get('ceAfter',-1)==e['cost'] and has_point(e.get('from')) and has_point(e.get('to')) and not pos_eq(e['from'],e['to']) and pos_eq(e.get('actual'),e['to']) and len(e.get('path',[]))>=2:
                blue_moves.append(e)
        if k=='shikiActionSuccess' and maho_id is not None and e.get('id')==maho_id and e.get('actor')=='mahoraga' and e.get('action')=='move' and e.get('turn')=='red' and e.get('rnd') in (water['rnd']-1,water['rnd']):
            b,a=e.get('before',{}),e.get('after',{})
            if b.get('ap')==1 and a.get('ap')==0 and (b.get('blueAdapt') or 0)>=2 and (a.get('blueAdapt') or 0)>=2 and a.get('apRnd')==b.get('apRnd') and not pos_eq(a,b) and has_point(a) and dist(a,anchor)<=break_range and e.get('ownerApBefore') is not None and e.get('ownerApBefore')==e.get('ownerApAfter'):
                shiki.append(e)
        if k=='knockbackActual' and maho_id is not None and launch['seq']<q<boost['seq'] and e.get('rnd')==water['rnd'] and e.get('id')==g and e.get('targetId')==maho_id and e.get('target')=='mahoraga' and e.get('weapon') in ('reinforce','黑闪'):
            b,a=e.get('before',{}),e.get('after',{})
            if b.get('actLeft')==0 and a.get('actLeft')==0 and (b.get('blueAdapt') or 0)>=2 and (a.get('blueAdapt') or 0)>=2 and b.get('hp',0)>0 and a.get('hp',0)>0 and has_point(b) and has_point(a) and not pos_eq(a,b) and dist(b,anchor)<=break_range<dist(a,anchor):
                pushes.append(e)
        if k=='reinforceAccepted' and maho_id is not None and launch['seq']<q<boost['seq'] and e.get('rnd')==water['rnd'] and e.get('actor')=='gojo' and e.get('id')==g and e.get('targetId')==maho_id and e.get('apBefore',-1)-e.get('apAfter',-1)==1 and e.get('actsAfter',-1)-e.get('actsBefore',-1)==1:
            # Net CE can include a real BF refund. Bind actual paid cast record.
            if (e.get('paidCE') or 0)>0 or any(c.get('kind')=='cast' and c.get('skill')=='reinforce' and c.get('actor')=='gojo' and c.get('id')==g and c.get('targetId')==maho_id and c.get('cost',0)>0 and same_action(c,e) and c['seq']<q for c in events):
                accepted.append(e)
    partial={'one_target_paid_zero_AP_blue':bool(blue_moves),'spent_adapted_maho_approach':bool(shiki),'actual_knockback_out_of_break_range':bool(pushes),'paid_reinforce':bool(accepted)}
    for m in blue_moves:
      for a in shiki:
       if a['seq']>=m['seq']:continue
       for k in pushes:
        if m['seq']>=k['seq'] or not pos_eq(a['after'],k['before']) or a['after'].get('apRnd')!=k['before'].get('apRnd'):continue
        for r in accepted:
            if k['seq']>=r['seq'] or not (r.get('actionEvidenceId')==k.get('actionEvidenceId') if r.get('actionEvidenceId') is not None or k.get('actionEvidenceId') is not None else same_action(r,k)):continue
            return {'status':'verified','blue_move':mark(m),'shiki_action':mark(a),'knockback':mark(k),'reinforce':mark(r),'boost':mark(boost),'water':mark(water),'fusion':mark(fusion),'anchor':anchor,'mahoId':maho_id,'blueId':bid,'redId':fusion.get('redId'),'distance_before':dist(k['before'],anchor),'distance_after':dist(k['after'],anchor)}
    return {'status':'failed','components':partial,'reason':'No ordered, same-ID actual paid Blue→reinforced displacement→capture maneuver'}
