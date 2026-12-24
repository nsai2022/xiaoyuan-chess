"""Synthetic analysis tests only (NOT real game evidence)."""
from copy import deepcopy
from test_score_causal import fixture
from score_causal import score
def actual_maneuver():
    m=fixture()
    E=m['events']
    E.insert(0,dict(E[0],kind='evidenceSchema',version=1,channels=['blueMoveSuccess','shikiActionSuccess','knockbackActual','reinforceAccepted']))
    boost=next(e for e in E if e.get('skill')=='blueChantBoost')
    launch=next(e for e in E if e.get('skill')=='water')
    fusion=next(e for e in E if e['kind']=='fusion');fusion['center']={'c':4,'r':4}
    pos=lambda c,r:{'c':c,'r':r}
    def row(ref,kind,**kw):return {'kind':kind,'t':ref['t'],'rnd':ref['rnd'],'turn':ref['turn'],**kw}
    shiki=row(launch,'shikiActionSuccess',actor='mahoraga',ownerId=2,id=31,action='move',before=dict(ap=1,apRnd=launch['rnd'],stage=2,blueAdapt=2,c=3,r=4,hp=950),after=dict(ap=0,apRnd=launch['rnd'],stage=2,blueAdapt=2,c=4,r=3,hp=950),ownerApBefore=1,ownerApAfter=1)
    idx=next(i for i,e in enumerate(E) if e is boost)
    E[idx:idx]=[
        shiki,
        row(boost,'blueMoveSuccess',actor='gojo',id=1,targetId=1,orbId=41,free=True,targets=1,cost=6,apBefore=2,apAfter=2,actsBefore=0,actsAfter=0,ceBefore=200,ceAfter=194,**{'from':pos(6,5),'to':pos(4,2)},actual=pos(4,2),path=[pos(6,5),pos(4,2)]),
        row(boost,'cast',actor='gojo',id=1,skill='reinforce',targetId=31,cost=6),
        row(boost,'knockbackActual',actor='gojo',id=1,targetId=31,target='mahoraga',weapon='reinforce',before=dict(c=4,r=3,actLeft=0,stage=2,blueAdapt=2,hp=800,apRnd=launch['rnd']),after=dict(c=4,r=1,actLeft=0,stage=2,blueAdapt=2,hp=800,apRnd=launch['rnd'])),
        row(boost,'reinforceAccepted',actor='gojo',id=1,targetId=31,apBefore=2,apAfter=1,actsBefore=0,actsAfter=1),
    ]
    for i,e in enumerate(E):e['seq']=i
    m['win']='draw' # no requirement on winner for preending. Synthetic record intentionally has no canonical finisher condition.
    return m

def test():
    m=actual_maneuver()
    s=score(m)
    assert all(v['preending_core'] and v['preending_full'] and not v['strict'] for v in s['variants'].values()),s['variants']
    for kind,changes in [
        ('blueMoveSuccess',{'orbId':999}),('blueMoveSuccess',{'apAfter':1}),('blueMoveSuccess',{'ceAfter':200}),('blueMoveSuccess',{'targets':2}),('blueMoveSuccess',{'kind':'blueMoveIntent'}),
        ('shikiActionSuccess',{'action':'attack'}),('knockbackActual',{'after':{'c':4,'r':3,'actLeft':0,'stage':2,'hp':800}}),('reinforceAccepted',{'apAfter':2}),('knockbackActual',{'targetId':999}),
    ]:
        a=deepcopy(m);next(e for e in a['events'] if e['kind']==kind).update(changes);s=score(a)
        assert all(v['preending_core'] and not v['preending_full'] for v in s['variants'].values()),(kind,changes,s)
    a=deepcopy(m);a['events']=[e for e in a['events'] if e['kind']!='evidenceSchema'];s=score(a)
    assert all(v['preending_core'] and not v['preending_full'] and v['preending_unobservable'] for v in s['variants'].values())
    print('Synthetic exact maneuver+winner-independent prefix unit tests PASS; not gameplay.')
if __name__=='__main__':test()
