"""Ambil sumber rujukan benchmark publik terpin; tidak memasang alat/akun.
Tidak menjadikan library yang maintenance-nya berhenti ini pilihan produksi.
"""
from pathlib import Path
from urllib.request import urlopen
import hashlib,json

target=Path(__file__).resolve().parent/'vendor'/'crypto-js-4.2.0'
target.mkdir(parents=True,exist_ok=True)
manifest=[]
for name in ['LICENSE','core.js','sha256.js','hmac.js','pbkdf2.js']:
    url='https://raw.githubusercontent.com/brix/crypto-js/4.2.0/'+name
    with urlopen(url,timeout=25) as response:
        content=response.read(300000)
    path=target/name
    if path.exists() and path.read_bytes()!=content:
        raise RuntimeError('Tidak menimpa sumber berbeda: '+name)
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(content)
    manifest.append({'file':name,'url':url,'sha256':hashlib.sha256(content).hexdigest(),'bytes':len(content)})
(target/'MANIFEST.json').write_text(json.dumps(manifest,indent=2)+'\n')
print(json.dumps(manifest))
