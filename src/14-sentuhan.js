/* ---------- partikel dari tubuh ---------- */
const vP=new T.Vector3();
function layar(tulang,naik=0){bone[tulang].getWorldPosition(vP);vP.y+=H*naik;vP.project(cam);return [(vP.x+1)/2*stage.clientWidth,(1-vP.y)/2*stage.clientHeight]}
function hambur(ikon,n,tulang,naik=0){const [x,y]=layar(tulang,naik);for(let i=0;i<n;i++){const d=document.createElement('div');d.className='terbang';d.textContent=ikon[i%ikon.length];stage.append(d);
  const u=random()*PI*2,r=55+random()*70,dx=Math.cos(u)*r,dy=sin(u)*r*.6-60;
  d.animate([{transform:`translate(${x-20}px,${y-20}px) scale(.2)`,opacity:1},{transform:`translate(${x-20+dx*.7}px,${y-20+dy*.7}px) scale(1) rotate(${dx/4}deg)`,opacity:1,offset:.6},{transform:`translate(${x-20+dx}px,${y-20+dy-30}px) scale(.8)`,opacity:0}],{duration:900+random()*600,delay:i*70,easing:'ease-out',fill:'both'}).onfinish=()=>d.remove()}}

/* ---------- sentuhan: ketuk atau usap ---------- */
const ray=new T.Raycaster(),titik=new T.Vector2();
let tekan=null,ketukKepala=[],gelak=0,gelakLalu=0;
function kena(e){const r=R.domElement.getBoundingClientRect();titik.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(titik,cam);
  const h=ray.intersectObjects(meshes,false)[0];if(!h)return null;const y=h.point.y/H,x=h.point.x/H;
  return y>.93?'kepala':y>.69?(x<0?'pipiKiri':'pipiKanan'):y>.56?'dada':y>.36?'perut':'kaki'}
/* suara anime (rekaman CC0, lihat suara/SUMBER.txt); bila belum termuat, pakai suara buatan */
const ANIME={tawa:['tawa1','tawa2','tawa3'],kaget:['kaget1','kaget2','kaget3'],sapa:['hello','hey','what'],terima:['terima'],pagi:['pagi'],dadah:['dadah']},bufAnime={},giliranAnime={};
let animeBunyi=false,animeDimuat=false;
function muatAnime(){if(animeDimuat)return;animeDimuat=true;const a=audio();
  for(const n of Object.values(ANIME).flat())fetch('suara/'+n+'.mp3').then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(x=>new Promise((ya,tidak)=>a.decodeAudioData(x,ya,tidak))).then(b=>bufAnime[n]=b).catch(()=>{})}
addEventListener('pointerdown',muatAnime,{once:true,capture:true});
function anime(jenis){if(!S.suara||animeBunyi||sibuk||ngoceh)return true;const ada=ANIME[jenis].map(n=>bufAnime[n]).filter(Boolean);if(!ada.length)return false;
  const k=giliranAnime[jenis]=((giliranAnime[jenis]===undefined?-1:giliranAnime[jenis])+1)%ada.length;
  /* sedikit dipercepat supaya nadanya lebih imut */
  animeBunyi=true;
  /* tunggu bunyi yang sedang berjalan (paling lama 1,2 detik), dan sisakan jeda sesudah bicara */
  const a=audio(),jeda=Math.min(1.2,max(0,nadaSampai-a.currentTime)),lama=ada[k].duration/1.14;suaraSampai=a.currentTime+jeda+lama+.3;
  setTimeout(()=>putar(ada[k],1.14),jeda*1000);setTimeout(()=>animeBunyi=false,(jeda+lama+.35)*1000);return true}
/* diketuk lebih dari 5 kali berturut-turut: kabur, mengintip, lalu "ciluk... ba!" */
let ketukBeruntun=0,ketukLalu=0,cilukSisi=1,cilukLangkah=0;
function mulaiCiluk(){akhiriSantap();mulai('ciluk',5.6);cilukSisi=random()<.5?-1:1;cilukLangkah=0;say('Kabur… hihi!');if(!anime('tawa'))suku(620,900,1400,.18,0,.5);
  for(let i=0;i<7;i++)nada(300+i*25,180,.07,i*.15,'sine',.25)}
function gerakCiluk(){if(aksi!=='ciluk'||rebah)return;const t=tAksi,sisi=cilukSisi;
  const lebarSetengah=cam.position.distanceTo(titikJaga.set(0,cam.position.y,0))*Math.tan(cam.fov*PI/360)*cam.aspect;
  const halus=(a,b)=>{const u=max(0,min(1,(t-a)/(b-a)));return u*u*(3-2*u)},jauh=lebarSetengah+H*.55,intip=lebarSetengah+H*.1;
  let x,miring=0,hadap=0,naik=0;
  if(t<1.2){x=sisi*jauh*halus(.15,1.2);hadap=sisi*1.35*halus(0,.25)}
  else if(t<2){x=sisi*jauh}
  else if(t<3.6){const u=halus(2,2.5);x=sisi*(jauh+(intip-jauh)*u);miring=sisi*.38*u}
  else{const u=halus(3.6,4.1);x=sisi*intip*(1-u);miring=sisi*.38*(1-u);naik=sin(max(0,min(1,(t-3.6)/.55))*PI)*H*.14}
  tokoh.position.x=x;tokoh.position.y+=naik;tokoh.rotation.z=miring;tokoh.rotation.y=hadap;tokoh.updateMatrixWorld(true);
  if(cilukLangkah===0&&t>2.35){cilukLangkah=1;say('Ciluk…',0);ngomong('Ciluk')}
  if(cilukLangkah===1&&t>3.6){cilukLangkah=2;say('Baaa!',2000);ngomong('Baa');if(!anime('tawa')){suku(520,880,1500,.35,0,.7);tawa(6,620)}hambur(['🎉','✨','💛'],14,'kepala',.1)}}
function reaksi(b,usap){
  if(aksi==='ciluk')return;
  if(!usap){const kini_=performance.now();ketukBeruntun=kini_-ketukLalu<5000?ketukBeruntun+1:1;ketukLalu=kini_;
    if(ketukBeruntun>5){ketukBeruntun=0;ketukKepala=[];mulaiCiluk();return}}
  const now=performance.now();
  if(b==='kepala'){
    ketukKepala=ketukKepala.filter(t=>now-t<2000);if(!usap)ketukKepala.push(now);
    if(ketukKepala.length>=4){ketukKepala=[];mulai('pusing',3.4);say('Aduh… pusing…');for(let i=0;i<9;i++)nada(900-i*40,600+i*30,.22,i*.25,'sine',.25);return}
    if(aksi==='pusing')return;
    if(aksi!=='elus'){mulai('elus',2.4);say('Mmm… enak dielus.');if(!anime('sapa'))hmm()}else dAksi=tAksi+1.6;
    hambur(['💖','💕','✨'],usap?3:6,'kepala',.1)}
  else if(b.startsWith('pipi')){giliranNgambek++;mulai(b==='pipiKiri'?'cubitKiri':'cubitKanan',3.6);say('Eh! Jangan cubit-cubit!');if(!anime('kaget'))suku(700,980,1500,.16);setTimeout(()=>{if(aksi&&aksi.startsWith('cubit')){say('Hmph! Aku ngambek.');if(!anime('sapa'))suku(480,300,600,.35,0,.55);hambur(['💢'],3,'kepala',.14)}},900)}
  else if(b==='perut'||b==='dada'){
    gelak=now-gelakLalu<6000?(gelak%3)+1:1;gelakLalu=now;
    mulai('geli',[2.2,2.8,3.8][gelak-1]);say(['Hihi, geli!','Hahaha! Geli, ah!','HAHAHA! Ampun, ampun!'][gelak-1]);if(!anime('tawa'))tawa(5+gelak*4,540+gelak*30);
    hambur(['😆','✨','💛','Ha!'],3+gelak*3,'badan',.12)}
  else{mulai('aduhKaki',1.9);say('Aduh! Jempolku!');if(!anime('kaget'))aduh();hambur(['💥','⭐'],4,'lutut_R')}
  ubah({senang:3});catatMisi('elus')}
R.domElement.addEventListener('pointerdown',e=>{
  audio();if(main){if(main.ketuk)main.ketuk();return}
  if(tidur){say('Ssst… tekan ☀️ untuk membangunkan.');return}
  if(kenaKucing(e)){tekanKucing={x:e.clientX,y:e.clientY,jarak:0};return}
  if(kenaMainan(e))return;
  let b=kena(e);
  /* saat diketuk beruntun, ketukan yang sedikit meleset karena Rayya melompat tetap dihitung */
  if(!b&&ketukBeruntun>0&&performance.now()-ketukLalu<5000&&abs(e.clientX-innerWidth/2)<min(innerWidth,innerHeight*.6)*.3&&e.clientY>innerHeight*.15&&e.clientY<innerHeight*.86)b='perut';
  if(b)tekan={x:e.clientX,y:e.clientY,b,jarak:0,usap:false};else geserX={x:e.clientX,dari:arahTuju}});
R.domElement.addEventListener('pointermove',e=>{if(tekanKucing){tekanKucing.jarak+=Math.hypot(e.clientX-tekanKucing.x,e.clientY-tekanKucing.y);tekanKucing.x=e.clientX;tekanKucing.y=e.clientY;if(tekanKucing.jarak>45){tekanKucing.usap=true;usapKucing()}}
  if(geserX)arahTuju=max(-.26,min(.26,geserX.dari-(e.clientX-geserX.x)/innerWidth*.8));if(!tekan)return;tekan.jarak+=Math.hypot(e.clientX-tekan.x,e.clientY-tekan.y);tekan.x=e.clientX;tekan.y=e.clientY;
  if(tekan.jarak>70){tekan.jarak=0;tekan.usap=true;const b=kena(e);if(b&&b!=='kaki'&&!b.startsWith('pipi')&&!(aksi==='geli'&&tAksi<.9))reaksi(b,true)}});
addEventListener('pointerup',()=>{if(tekanKucing&&!tekanKucing.usap)ketukKucing();tekanKucing=null;if(tekan&&!tekan.usap)reaksi(tekan.b,false);tekan=null});
addEventListener('pointercancel',()=>tekan=tekanKucing=null);

