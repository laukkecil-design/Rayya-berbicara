/* Simpan berkas game supaya cepat dibuka dan bisa dipakai tanpa internet.
   Halaman dan kode: selalu coba yang terbaru. Gambar, model, suara: langsung dari simpanan.
   Nama simpanan ASET diisi otomatis oleh bangun.py dari isi berkasnya. */
const KODE='rayya-kode',ASET='rayya-aset-fd9f769c17',BERKAS=["./", "index.html", "manifest.json", "avatar-glb.js", "gerak.js", "vendor/three.js", "musik.js", "suara/tawa1.mp3", "suara/tawa2.mp3", "suara/tawa3.mp3", "suara/kaget1.mp3", "suara/kaget2.mp3", "suara/kaget3.mp3", "suara/hello.mp3", "suara/hey.mp3", "suara/what.mp3", "suara/terima.mp3", "suara/pagi.mp3", "suara/dadah.mp3",  "ikon/ayunan.png", "kucing.glb", "makanan.glb", "apple-touch-icon.png", "ikon-192.png", "ikon-512.png", "ikon/album.png", "ikon/apel.png", "ikon/baju.png", "ikon/baju_angkatan.png", "ikon/baju_batik.png", "ikon/baju_biru.png", "ikon/baju_denim.png", "ikon/baju_distro.png", "ikon/baju_jaslab.png", "ikon/baju_kaus.png", "ikon/baju_kebaya.png", "ikon/baju_ojek.png", "ikon/baju_rajut.png", "ikon/baju_piyama.png", "ikon/baju_hujan.png", "ikon/baju_dokter.png", "ikon/baju_astronot.png", "ikon/bola.png", "ikon/eskrim.png", "ikon/joget.png", "ikon/kasur.png", "ikon/lampu.png", "ikon/mandi.png", "ikon/matahari.png", "ikon/mie.png", "ikon/mik.png", "ikon/nasi.png", "ikon/piring.png", "ikon/pisang.png", "ikon/pohon.png", "ikon/putar.png", "ikon/sabun.png", "ikon/salto.png", "ikon/sepatu.png", "ikon/silat.png", "ikon/sofa.png", "ikon/suara.png", "ikon/susu.png", "ikon/tangan.png", "ikon/tinju.png", "ikon/tutup.png", "ruang/dapur.glb", "ruang/dapur.jpg", "ruang/kamar.glb", "ruang/kamar.jpg", "ruang/main.glb", "ruang/main.jpg", "ruang/mandi.glb", "ruang/mandi.jpg", "ruang/taman.glb", "ruang/taman.jpg", "font/500.woff2", "font/700.woff2", "font/800.woff2"];
const halaman=u=>/(\/|\.html|\.json|musik\.js)$/.test(u.pathname);
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const a=await caches.open(ASET),k=await caches.open(KODE);
  /* satu per satu, supaya tidak memenuhi sambungan */
  for(const f of BERKAS){const u=new URL(f,location),c=halaman(u)?k:a;if(!await c.match(u))await c.add(u).catch(()=>{})}})())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==KODE&&x!==ASET).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const ambil=nama=>fetch(r.url,{cache:'no-cache'}).then(h=>{if(h.ok){const salin=h.clone();caches.open(nama).then(c=>c.put(r,salin))}return h});
  if(!halaman(u)){e.respondWith(caches.open(ASET).then(c=>c.match(r,{ignoreSearch:true})).then(h=>h||ambil(ASET)));return}
  const simpanan=()=>caches.match(r,{ignoreSearch:true}),jaringan=ambil(KODE);
  /* sinyal lemah: setelah beberapa detik pakai simpanan, unduhan diteruskan untuk lain kali */
  const lambat=new Promise(ok=>setTimeout(ok,r.mode==='navigate'?5000:3000)).then(simpanan).then(h=>h||jaringan);
  e.respondWith(Promise.race([jaringan,lambat]).catch(()=>simpanan()));e.waitUntil(jaringan.catch(()=>{}))});
