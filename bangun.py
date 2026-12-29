#!/usr/bin/env python3
"""Gabungkan potongan di src/ (urut nama berkas) menjadi index.html.
Sunting berkas di src/, lalu jalankan:  python3 bangun.py
index.html jangan disunting langsung."""
import glob, os
akar=os.path.dirname(os.path.abspath(__file__))
isi=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(akar,'src','*'))))
open(os.path.join(akar,'index.html'),'w',encoding='utf-8').write(isi)
print('index.html ditulis,',len(isi),'huruf')

# nama simpanan aset di sw.js mengikuti isi berkas, supaya perangkat mengambil ulang hanya kalau ada yang berubah
import hashlib, re
sw=open(os.path.join(akar,'sw.js'),encoding='utf-8').read()
h=hashlib.sha1()
for f in re.findall(r'"([^"]+)"',sw.split('BERKAS=')[1].split('];')[0]):
    p=os.path.join(akar,f)
    if os.path.isfile(p) and not f.endswith(('.html','.json','musik.js')): h.update(f.encode()+open(p,'rb').read())
open(os.path.join(akar,'sw.js'),'w',encoding='utf-8').write(re.sub(r"rayya-aset-[0-9a-f]+",'rayya-aset-'+h.hexdigest()[:10],sw))
print('simpanan aset',h.hexdigest()[:10])
