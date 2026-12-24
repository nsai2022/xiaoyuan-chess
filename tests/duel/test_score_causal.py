"""Synthetic unit tests for the ANALYSIS MATCHER only. These are not simulated
games, cannot be counted as natural play, and never enter published scores."""
import copy
from score_causal import score
def fixture(winner='gojo'):
    E=[];rn=1;turn='black';t=0
    G={'id':1,'ut':'gojo','hp':2000,'brain':0,'arm':False,'bf':0,'zone':None,'pending':None,'red':None}
    S={'id':2,'ut':'sukuna','hp':2000,'brain':0,'arm':False,'bf':0,'zone':None,'pending':None,'wheel':False,'reveal':False,'hidden':True,'ready':False,'adapt':{'blue':0,'red':0}}
    M={'id':31,'sk':'mahoraga','hp':950,'stage':2};A={'id':32,'sk':'agito','hp':460}
    living=[]
    def e(kind,**kw):
        o=dict(seq=len(E),t=t,rnd=rn,turn=turn,kind=kind,**kw);E.append(o);return o
    def st():return e('state',units=copy.deepcopy([G,S]),mob=copy.deepcopy(living))
    def act(k,a='gojo',**kw):
        nonlocal t
        t+=1;return e('cast',actor=a,skill=k,id=1 if a=='gojo' else 2,cost=kw.pop('cost',10),**kw)
    def hit(k,a,b,src,dst,lost=100,hp=100,**kw):return e('hit',skill=k,actor=a,target=b,srcId=src,targetId=dst,lost=lost,hp=hp,**kw)
    def beat(i,stance):
        nonlocal t,rn
        rn+=1;t+=1;G['pending']=stance;st()
        d=[{'id':1,'active':True},{'id':2,'active':True}]
        shell=[];collapse=[];delay=None;damage=[];rescue=[]
        if i<5:shell=[{'source':2,'target':1,'amount':720,'hp':0}]
        if i in (3,4):collapse=[{'id':1,'outer':True},{'id':2,'body':True}]
        else:collapse=[{'id':1,'outer':True}]
        if i==5:
            delay={'fastId':1,'slowId':2};damage=[{'source':1,'target':2,'kind':'void','actual':125,'delay':True}]
            collapse=[{'id':1,'rescue':True},{'id':2,'body':True}];rescue=[{'owner':2,'target':1,'zoneOwner':1}]
        e('domainBeat',deploy=d,units=[{'id':1,'zone':False},{'id':2,'zone':False}],shell=shell,damage=damage,collapse=collapse,delay=delay,rescue=rescue)
        G['pending']=None;st()
    st();act('prep',prepTarget='chant');st();act('chant',veiled=True,prepared=True);hit('chant','gojo','sukuna',1,2);st()
    for i,s in enumerate(('void','voidReverse','voidMini','voidMini','void'),1):beat(i,s)
    rn+=1;G['brain']=S['brain']=5;st();act('revealWheel','sukuna');S.update(wheel=True,reveal=True,hidden=False);st()
    rn+=1;t+=1;hit('redLoop','gojo','sukuna',1,2);st();act('fist');hit('黑闪','gojo','sukuna',1,2);G['bf']=1;st()
    rn+=1;living[:]=[M,A];st();act('reinforce');hit('黑闪','gojo','agito',1,32);G['bf']=2;st()
    t+=1;hit('adapted','mahoraga','gojo',31,1,lost=420,hp=1580,arm=True);e('spaceArm',actor='mahoraga',target='gojo',targetId=1,landed=420,threshold=380,severed=True)
    G['hp']=1580;G['arm']=True;st();act('observeSpace','sukuna',cost=0);S['ready']=True;st()
    rn+=1;act('fist');hit('黑闪','gojo','mahoraga',1,31);G['bf']=3;st()
    act('blue');e('shikiDeath',sk='agito',id=32,ownerId=2);hit('blue','gojo','agito',1,32,lost=460,hp=0);living.remove(A);st()
    S['adapt']={'blue':2,'red':1};st();act('heal',cost=50);G['hp']=1900;G['arm']=False;st()
    rn+=1;G['red']=[42,3,4,True];G['bo']=[[41,4,4,100]];st();act('reservePurpleChant',targetOrbId=41,cost=55);st()
    turn='red';act('water','sukuna',targetOrbId=42,cost=26);st()
    rn+=1;turn='black';act('blueChantBoost',targetOrbId=41,cost=13);st()
    t+=1;e('water',actor='sukuna',shotId=43,hitKind='orb',orbOwnerId=1,orbId=41,targetOwnerId=1,targetOrbKind='red',targetOrbId=42,intercepted=True)
    e('shikiDeath',sk='mahoraga',id=31,ownerId=2);hit('burst2','gojo','mahoraga',1,31,lost=950,hp=0);living.remove(M)
    e('fusion',chanted=True,blueId=41,redId=42,hits=[{'id':31,'lost':950}]);G['red']=None;st()
    rn+=1
    if winner=='gojo':
        act('red');e('death',actor='sukuna',id=2);hit('red','gojo','sukuna',1,2,hp=0);S['hp']=0
    else:
        turn='red';act('worldVow','sukuna');e('death',actor='gojo',id=1);hit('world','sukuna','gojo',2,1,hp=0);G['hp']=0
    st()
    return {'seed':'SYNTHETIC TEST, NOT GAME','win':winner,'events':E}
def full(m,v):return score(m)['variants'][v]['strict']
def test():
    variants=('agreed32','post_sever_bf')
    for winner in ('gojo','sukuna'):
        m=fixture(winner)
        assert all(full(m,v) for v in variants),score(m)['variants']
    def altered(pred,fn,v=None):
        m=fixture()
        for e in m['events']:
            if pred(e):fn(e)
        for k in ([v] if v else variants):assert not full(m,k),(k,pred)
    altered(lambda e:e['kind']=='domainBeat' and e.get('rescue'),lambda e:e['rescue'][0].update(zoneOwner=99))
    altered(lambda e:e['kind']=='domainBeat' and e.get('delay'),lambda e:e['delay'].update(fastId=2))
    altered(lambda e:e['kind']=='water',lambda e:e.update(targetOrbId=999))
    altered(lambda e:e['kind']=='water',lambda e:e.update(orbId=999))
    altered(lambda e:e['kind']=='cast' and e.get('skill')=='blueChantBoost',lambda e:e.update(rnd=99))
    altered(lambda e:e['kind']=='hit' and e.get('target')=='agito' and e.get('skill')=='blue',lambda e:e.update(skill='purple'))
    altered(lambda e:e['kind']=='hit' and e.get('target')=='mahoraga' and e.get('skill')=='burst2',lambda e:e.update(skill='purple'))
    altered(lambda e:e['kind']=='cast' and e.get('skill')=='heal',lambda e:e.update(cost=0))
    altered(lambda e:e['kind']=='hit' and e.get('skill')=='adapted',lambda e:e.update(srcId=99))
    altered(lambda e:e['kind']=='hit' and e.get('target')=='mahoraga' and e.get('skill')=='黑闪',lambda e:e.update(skill='fist'),'post_sever_bf')
    altered(lambda e:e['kind']=='hit' and e.get('target')=='agito' and e.get('skill')=='黑闪',lambda e:e.update(skill='fist'),'agreed32')
    # Multiple possible later loops are evaluated: insert an earlier actual loop
    # after wheel but too early to pair, retaining the true later pair.
    m=fixture();E=m['events'];r=next(q for q in E if q['kind']=='hit' and q.get('skill')=='redLoop')
    ix=next(i for i,q in enumerate(E) if q is r)
    early={**r,'rnd':r['rnd']-2}; E.insert(ix,early)
    for i,e in enumerate(E):e['seq']=i
    assert all(full(m,v) for v in variants)
    print('Synthetic scorer unit cases PASS; not gameplay or natural-seed evidence.')
if __name__=='__main__':test()
