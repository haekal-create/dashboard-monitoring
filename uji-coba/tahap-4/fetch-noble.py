from pathlib import Path
import urllib.request,hashlib,json
root=Path('/Users/haekal/Documents/Magang/Project/Fix Version 2.8/uji-coba/tahap-4/vendor/noble-hashes-2.4.0')
root.mkdir(parents=True,exist_ok=True)
base='https://raw.githubusercontent.com/paulmillr/noble-hashes/2.4.0/'
files=['LICENSE','package.json','src/utils.ts','src/_md.ts','src/_u64.ts','src/sha2.ts','src/hmac.ts','src/pbkdf2.ts']
manifest=[]
for name in files:
 data=urllib.request.urlopen(base+name,timeout=25).read();p=root/name;p.parent.mkdir(parents=True,exist_ok=True)
 if p.exists():assert p.read_bytes()==data,'Source differs; review instead of overwrite'
 else:p.write_bytes(data)
 manifest.append({'path':name,'url':base+name,'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()})
(root/'MANIFEST.json').write_text(json.dumps({'version':'2.4.0','purpose':'LAB maintained KDF candidate; public vectors only','files':manifest},indent=2)+'\n')
print(json.dumps(manifest))
