"""Configure the tested Worker endpoint and rehash frontend cache. Run from repo root."""
import hashlib,json,re,sys
from pathlib import Path
from urllib.parse import urlsplit
base=sys.argv[1].rstrip('/') if len(sys.argv)==2 else ''
u=urlsplit(base)
if u.scheme!='https' or not u.hostname or u.username or u.password or u.path or u.query or u.fragment:
 raise SystemExit('用法：python online-deploy/configure_backend.py https://your-worker.your-subdomain.workers.dev')
root=Path.cwd();sha=lambda b:hashlib.sha256(b).hexdigest();compact=lambda d:json.dumps(d,separators=(',',':'),ensure_ascii=False)
for filename in ['index.html','wild.html']:
 p=root/filename;s,n=re.subn(r'(name="xy-online-endpoint" content=")[^"]*',lambda m:m[1]+base,p.read_text());assert n==1;p.write_text(s)
p=root/'sw.js';s=p.read_text();e=json.loads(re.search(r'^const e = (\{.*?\});',s,re.M)[1]);sizes=json.loads(re.search(r'const sizes=(\{.*?\});',s)[1])
for f in ['index.html','wild.html']:
 data=(root/f).read_bytes();e[f]=sha(data);sizes[f]=len(data)
s=re.sub(r'^const e = \{.*?\};','const e = '+compact(e)+';',s,flags=re.M);s=re.sub(r'const sizes=\{.*?\};','const sizes='+compact(sizes)+';',s);s=re.sub(r'ink-[0-9a-f]{16}','ink-'+sha(compact(e).encode())[:16],s,count=1);p.write_text(s)
assert all((root/f).is_file() and sha((root/f).read_bytes())==h for f,h in e.items())
print('配置成功；完整文件清单',len(e),'项校验一致。请验证线上健康检查和联机流程后再推送。')
