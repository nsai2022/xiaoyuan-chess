from playwright.sync_api import sync_playwright
from pathlib import Path
import re,sys,json,collections,os
HERE=Path(__file__).resolve().parent
os.chdir(HERE.parent.parent)

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
 p=b.new_page(viewport={'width':402,'height':880},service_workers='block')
 p.on('pageerror',lambda e: print(e.stack[:480]))
 p.on('console',lambda msg: print(msg.text[:220]) if msg.type in ['error','warning'] and 'AI' in msg.text else None)
 def serve(r):
  if not r.request.url.startswith('https://nsai2022.github.io/xiaoyuan-chess/'):return r.abort()
  path=Path(r.request.url.split('xiaoyuan-chess/')[-1].split('?')[0] or 'index.html').resolve()
  if not path.is_relative_to(Path.cwd()):return r.abort()
  if not path.is_file():return r.fulfill(status=404)
  if path.name=='index.html':return r.fulfill(content_type='text/html',body=re.sub(' integrity="[^"]+"','',path.read_text()))
  if path.name.startswith('play-'):
   s=path.read_text()
   if 'check' not in sys.argv:s=s.replace('function an(t, e, n, o) {','function an(t,e,n,o){if(t.j){if(!World.route(t,e,n))throw Error("route");window.trace.push("move");en(t);Duel.move(t,{c:e,r:n});o();return true}').replace('u.mana-=actionCost;','window.trace.push(k);u.mana-=actionCost;')
   s=s.replace('const lost=before-', 'if(b.hp<=0)window.lastLethal=k;const lost=before-')
   if 'check' not in sys.argv and 'function shikigamiAction(' in s:
    a=s.index('function shikigamiAction('); b=s.index('\nfunction ',a+10); s=s[:a]+s[a:b].replace('m.actLeft--;',"window.trace.push('shiki:'+action);m.actLeft--;")+s[b:]
   if 'check' in sys.argv:s=s.replace('return {stage,','return {events:()=>effects,scene:()=>scene,stage,',1)
   i=s.rfind('}();')
   return r.fulfill(content_type='text/javascript',body=s[:i]+'''window.api={P,T,ja,Duel,He,ze,Gn,lt,Nn,ao,zn,World,St,qe,an,en,bt,go,Jn,ro,setBoss:v=>bossPreset=v};'''+s[i:])
  r.fulfill(path=path)
 p.route('**/*',serve)
 p.goto('https://nsai2022.github.io/xiaoyuan-chess/')
 p.evaluate("""()=>{let {P,T,ja,He}=api;P.snd=false;P.gameType='boss';P.mode='aivai';P.ad={black:'hard',red:'hard'};T.black=['gojo'];T.red=['sukuna'];ja();He();P.paused=true;}""")
 if 'check' in sys.argv:
  exec((HERE/'check.py').read_text());sys.exit()
 mirror=next((x for x in sys.argv[2:] if x in ('gojo','sukuna')),'')
 shinjuku='--shinjuku' in sys.argv
 if shinjuku:p.evaluate("()=>api.setBoss('shinjuku')")
 p.evaluate('k=>window.mirror=k',mirror)
 p.evaluate('n=>window.seedOffset=n',int(os.getenv('SEED_OFFSET','0')))
 data=p.evaluate((HERE/'league.js').read_text(),int(sys.argv[1]) if len(sys.argv)>1 else 200)
 (HERE/((mirror or '')+('shinjuku-' if shinjuku else '')+'run.json')).write_text(json.dumps(data,ensure_ascii=False))
 print(collections.Counter((m['first'],m['win']) for m in data),sum(m['turn'] for m in data)/len(data))
 print(collections.Counter(a for m in data for a in m['log']))
 print(data[:1])
