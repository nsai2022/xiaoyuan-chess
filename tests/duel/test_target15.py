"""Synthetic scoring tests only; do not count as natural game evidence."""
from copy import deepcopy
from test_score_maneuver import actual_maneuver
from score_causal import score

def target(m): return score(m)['variants']['agreed32']['target15']
def test():
    m=actual_maneuver()
    assert target(m)['complete'] and target(m)['prefix_length']==15
    # Finish after actual fusion without Maho dying OR any winner.
    q=deepcopy(m)
    end=next(e['seq'] for e in q['events'] if e['kind']=='fusion')
    q['events']=[e for e in q['events'] if e['seq']<=end and not (e['kind']=='shikiDeath' and e.get('sk')=='mahoraga') and not (e['kind']=='hit' and e.get('skill')=='burst2')]
    q['win']=None
    assert target(q)['complete'] and target(q)['prefix_length']==15
    # Do not count a mere intention, or capture of a different orb.
    for kind,field,bad in [('blueMoveSuccess','free',False),('shikiActionSuccess','action','attack'),('knockbackActual','targetId',999),('water','orbId',999),('reinforceAccepted','apAfter',2)]:
        wrong=deepcopy(q);next(e for e in wrong['events'] if e['kind']==kind)[field]=bad
        assert not target(wrong)['complete'] and target(wrong)['prefix_length']==14,(kind,target(wrong))
    wrong=deepcopy(q);wrong['error']='runtime error';assert not target(wrong)['complete']
    print('Synthetic target15: no Maho death or winner required; full maneuver and exact IDs required. PASS')
if __name__=='__main__':test()
