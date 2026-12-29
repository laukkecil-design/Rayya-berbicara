#!/usr/bin/env python3
"""Gabungkan potongan di src/ (urut nama berkas) menjadi index.html.
Sunting berkas di src/, lalu jalankan:  python3 bangun.py
index.html jangan disunting langsung."""
import glob, os
akar=os.path.dirname(os.path.abspath(__file__))
isi=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(akar,'src','*'))))
open(os.path.join(akar,'index.html'),'w',encoding='utf-8').write(isi)
print('index.html ditulis,',len(isi),'huruf')
