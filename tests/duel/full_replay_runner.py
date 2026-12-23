"""Single browser page canonical replay harness. No state resets between modules."""
from pathlib import Path
import argparse, importlib.util, json, os, re, sys
from playwright.sync_api import sync_playwright

def load(path):
    path=Path(path).resolve()
    spec=importlib.util.spec_from_file_location('replay_'+path.stem, path)
    mod=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    body=getattr(mod,'SCENARIO',None)
    if not isinstance(body,str):
        raise ValueError(f'{path.name} must expose a reusable async JavaScript SCENARIO')
    return body

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--repo', required=True)
    ap.add_argument('--modules',nargs='+',required=True)
    ap.add_argument('--out',required=True)
    ap.add_argument('--tape',type=json.loads,default={})
    args=ap.parse_args()
    root=Path(args.repo).resolve()
    sys.path.insert(0,str(root/'tests/duel'))
    from shinjuku_test import HOOK
    result=[]
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
        page=browser.new_page(viewport={'width':402,'height':880},service_workers='block')
        errs=[]
        page.on('pageerror',lambda e:errs.append(str(e)))
        def serve(route):
            base='https://nsai2022.github.io/xiaoyuan-chess/'
            if not route.request.url.startswith(base):return route.abort()
            target=(root/(route.request.url[len(base):].split('?')[0] or 'index.html')).resolve()
            if not target.is_relative_to(root) or not target.is_file():return route.fulfill(status=404)
            if target.name=='index.html':return route.fulfill(content_type='text/html',body=re.sub(r' integrity="[^"]+"','',target.read_text()))
            if target.name.startswith('play-') and target.suffix=='.js':
                source=target.read_text();idx=source.rfind('}();');assert idx>=0
                return route.fulfill(content_type='text/javascript',body=source[:idx]+HOOK+source[idx:])
            return route.fulfill(path=target)
        page.route('**/*',serve);page.goto('https://nsai2022.github.io/xiaoyuan-chess/')
        page.evaluate('()=>{window.fullReplay=true}')
        for index,path in enumerate(args.modules):
            try:
                scenario=load(path)
                if index==0 and args.tape:
                    assert 'byIndex:{}' in scenario, 'first module lacks initial RNG tape slot'
                    scenario=scenario.replace('byIndex:{}','byIndex:'+json.dumps(args.tape),1)
                r=page.evaluate(scenario)
                boundary=page.evaluate('''()=>({round:api.P.rnd,turn:api.P.turn,over:api.P.over,ap:[api.P.pl.black.ap,api.P.pl.red.ap],units:api.P.pcs.map(u=>({id:u.id,ut:u.ut,f:u.f,c:u.c,r:u.r,hp:u.hp,mhp:u.mhp,mana:u.mana,acts:u.acts,j:u.j})),mobs:api.P.mobs,walls:api.P.walls,duelEvents:api.P.duelEvents,duelRubble:api.P.duelRubble,duelProjectiles:api.P.duelProjectiles})''')
                result.append({'module':Path(path).name,'result':r,'boundary':boundary,'pageErrors':list(errs)})
                print(json.dumps({'module':Path(path).name,'pass':r.get('pass',True) if isinstance(r,dict) else True,'boundaryRound':boundary['round'],'errors':errs},ensure_ascii=False),flush=True)
                if errs or isinstance(r,dict) and r.get('pass') is False:break
            except Exception as exc:
                result.append({'module':Path(path).name,'pass':False,'error':str(exc),'pageErrors':list(errs)})
                print('FAILED',Path(path).name,exc,flush=True)
                break
        browser.close()
    Path(args.out).write_text(json.dumps(result,ensure_ascii=False,indent=2))
    success=len(result)==len(args.modules) and all(x.get('pass',True) and x.get('result',{}).get('pass',True) and not x.get('pageErrors') for x in result)
    if success:
        traces=[]
        for x in result:
            r=x['result']; entries=r.get('trace') or r.get('steps') or []
            if not isinstance(entries,list):raise ValueError('module did not return its action trace')
            traces.extend(entries)
        paid=sum(int(x.get('ap',0)) for x in traces)
        free=sum(1 for x in traces if int(x.get('ap',0))==0)
        last=result[-1]['boundary'];print(json.dumps({'actualSteps':len(traces),'paidAP':paid,'zeroAP':free,'finalRound':last['round'],'over':last['over'],'finalUnits':[{k:u[k] for k in ('id','ut','hp','mana','c','r')} for u in last['units']]},ensure_ascii=False),flush=True)
        success=success and len(traces)==146 and paid==134 and free==12 and last['round']==32

    raise SystemExit(0 if success else 1)
if __name__=='__main__':main()
