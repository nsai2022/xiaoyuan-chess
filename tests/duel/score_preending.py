"""One-version natural cohort, strictly deduplicated by seed before scoring.
Do not combine different engine candidates with the same seeds."""
import argparse,collections,hashlib,json
from pathlib import Path
from score_causal import score

def fingerprint(m):
    # Different simulator batch starts may offset virtual clock by a constant.
    # Retain actual timings relative to first event, all action order, states,
    # winner, finish, round and error.
    t0=m['events'][0].get('t',0) if m.get('events') else 0
    events=[{**e,**({'t':e['t']-t0} if 't' in e else {})} for e in m.get('events',[])]
    return hashlib.sha256(json.dumps({**m,'events':events},sort_keys=True,separators=(',',':')).encode()).hexdigest()
def run(files):
    seen={};duplicates=0;records=[]
    for path in files:
        for line in Path(path).open():
            if not line.strip():continue
            m=json.loads(line);key=m.get('seed')
            if not isinstance(key,int):raise ValueError('Natural cohort requires actual integer seed')
            f=fingerprint(m)
            if key in seen:
                if seen[key]!=f:raise ValueError(f'conflicting results for seed {key} (do not merge different builds or real/fast cohorts)')
                duplicates+=1;continue
            seen[key]=f;records.append(score(m))
    summary={'unique_seeds':len(records),'duplicates_removed':duplicates,'evidence_schema_games':sum(r['evidence_schema_complete'] for r in records),
      'variants':{}}
    for v in ('agreed32','post_sever_bf'):
        candidates=[(r['seed'],r['win'],r['round'],r['variants'][v]) for r in records]
        summary['variants'][v]={'strict_legacy_winner':sum(q['strict'] for _,_,_,q in candidates),
            'core_preending_any_winner_or_draw':sum(q['preending_core'] for _,_,_,q in candidates),
            'full_preending_with_exact_maneuver':sum(q['preending_full'] for _,_,_,q in candidates),
            'core_but_exact_maneuver_unobservable':sum(q['preending_unobservable'] for _,_,_,q in candidates),
            'prefix_histogram':dict(collections.Counter(q['prefix_length'] for _,_,_,q in candidates)),
            'next_missing':dict(collections.Counter(q['next_missing'] for _,_,_,q in candidates)),
            'best':[{**{'seed':s,'winner':w,'round':r},**q} for s,w,r,q in sorted(candidates,key=lambda x:x[3]['prefix_length'],reverse=True)[:5]]}
    links=[{'seed':r['seed'],**q} for r in records for q in r['linked_maneuvers']]
    summary['mechanical_link_evidence']={'num_links':len(links),'statuses':dict(collections.Counter(q['evidence']['status'] for q in links)),'links':links}
    return {'summary':summary,'records':records}
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('files',nargs='+');p.add_argument('--out',type=Path,required=True);a=p.parse_args()
    result=run(a.files);a.out.write_text(json.dumps(result,ensure_ascii=False,indent=2));print(json.dumps(result['summary'],ensure_ascii=False,indent=2))
