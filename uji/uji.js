/* Uji otomatis game di browser tanpa layar.
   Jalankan dari folder utama:  node uji/uji.js
   Butuh Playwright beserta Chromium-nya. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const AKAR=path.join(__dirname,'..');
const TIPE={js:'text/javascript',png:'image/png',jpg:'image/jpeg',glb:'model/gltf-binary',json:'application/json',woff2:'font/woff2',html:'text/html'};
let gagal=0;const cek=(nama,ok,ket)=>{console.log((ok?'LOLOS  ':'GAGAL  ')+nama+(ket?'  '+ket:''));if(!ok)gagal++};
(async()=>{
const srv=http.createServer((q,r)=>{const f=path.join(AKAR,decodeURIComponent(q.url.split('?')[0].slice(1))||'index.html');
  if(!f.startsWith(AKAR)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}
  r.setHeader('content-type',TIPE[f.split('.').pop()]||'application/octet-stream');r.end(fs.readFileSync(f))});
await new Promise(ok=>srv.listen(0,ok));const alamat='http://localhost:'+srv.address().port+'/';
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});

const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true}),p=await c.newPage(),galat=[],hilang=[];
p.on('pageerror',e=>galat.push(e.message));p.on('console',m=>{if(m.type()==='error')galat.push(m.text())});
p.on('response',r=>{if(r.status()>=400)hilang.push(r.url())});
await p.addInitScript(()=>localStorage.setItem('neng-bicara-v1','{"kenal":true}'));
await p.goto(alamat);
cek('game terbuka',await p.waitForFunction('window.__siap&&window.GERAK',null,{timeout:90000}).then(()=>true,()=>false));
await p.waitForTimeout(3000);
const klik=t=>p.evaluate(t=>{const x=[...document.querySelectorAll('button')].find(b=>b.dataset.r===t||b.textContent.includes(t));if(x)x.click()},t);

/* semua tombol terlihat dan bisa disentuh di beberapa ukuran layar */
for(const [w,h] of [[320,480],[360,560],[390,664],[430,900],[800,1280]]){
  await p.setViewportSize({width:w,height:h});await p.waitForTimeout(800);const buruk=[];
  for(const [ruang,menu] of [['main',null],['main','Baju'],['main','Silat'],['dapur',null],['taman',null]]){
    await klik(ruang==='main'?'dapur':'main');await klik(ruang);if(menu)await klik(menu);await p.waitForTimeout(350);
    if(menu==='Baju'){const n_=await p.evaluate(()=>{const l=document.getElementById('lembar'),b=l.querySelectorAll('[data-baju]').length;l.querySelector('[data-x]').click();return b});if(n_<17)buruk.push('lemari hanya '+n_)}
    buruk.push(...await p.evaluate(()=>[...document.querySelectorAll('#kiri button,#pilih button,#tab button')].filter(x=>getComputedStyle(x).display!=='none'&&!x.hidden).filter(x=>{const r=x.getBoundingClientRect(),atas=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
      return !r.width||r.left<-2||r.right>innerWidth+2||r.top<-2||r.bottom>innerHeight+2||!x.contains(atas)}).map(x=>x.textContent.trim()||x.id||x.dataset.r)))}
  cek(`tombol ${w}x${h}`,!buruk.length,buruk.join(', '))}

/* ketuk acak di semua ruangan */
await p.setViewportSize({width:390,height:844});
const ruang=['main','dapur','mandi','kamar','taman'],mulai=Date.now();let n=0;
while(Date.now()-mulai<90000){await p.mouse.click(20+Math.random()*350,90+Math.random()*640);n++;
  if(n%5===0){const d=await p.$$('#pilih button'),x=d[Math.random()*d.length|0];if(x)await x.click({timeout:800}).catch(()=>{})}
  if(n%19===0)await klik(ruang[Math.random()*5|0]);
  if(n%31===0)await p.evaluate(()=>{const x=document.querySelector('#isiLembar [data-x]');if(x)x.click()});
  await p.waitForTimeout(150)}
cek(`ketuk acak ${n} kali`,!galat.length,[...new Set(galat)].slice(0,3).join(' | '));
cek('tidak ada berkas hilang',!hilang.length,[...new Set(hilang)].join(', '));

/* tanpa internet */
await p.evaluate(()=>navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready));await p.waitForTimeout(5000);
await c.setOffline(true);srv.close();srv.closeAllConnections();await p.reload();
cek('terbuka tanpa internet',await p.waitForFunction('window.__siap&&window.GERAK',null,{timeout:60000}).then(()=>true,()=>false));
await b.close();console.log(gagal?gagal+' uji gagal':'semua uji lolos');process.exit(gagal?1:0)})();
