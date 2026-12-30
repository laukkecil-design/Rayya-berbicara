/* ---------- ruangan ---------- */
/* keinginan Rayya: muncul sebagai gelembung pikiran; kalau dipenuhi, anak dapat stiker */
const INGIN={makan:['apel','dapur','Aku lapar'],mandi:['mandi','mandi','Aku mau mandi'],tidur:['kasur','kamar','Aku ngantuk'],joget:['joget','main','Ayo joget'],elus:['tangan','main','Elus aku dong'],main:['bola','main','Ayo tangkis bola']};
const STIKER=['🐱','🐰','🐼','🦊','🐸','🦋','🐯','🐨','🐷','🐵','🦄','🐢','🍓','🌈','⭐','🚲','🎈','🌻','🍭','🚀','🐬','🐝','🎸','👑'];
let ingin=null,tIngin=0;
const gelembung_=$('ingin');
function inginBaru(){/* mandi dan tidur hanya diminta kalau memang sudah perlu */
  const k=Object.keys(INGIN).filter(x=>x!==S.inginLalu&&(x!=='mandi'||S.bersih<75)&&(x!=='tidur'||S.energi<60));
  const butuh=S.kenyang<50?'makan':S.bersih<50?'mandi':S.energi<30?'tidur':null;
  ingin=butuh&&butuh!==S.inginLalu?butuh:k[Math.random()*k.length|0];S.inginLalu=ingin;
  gelembung_.innerHTML=`<img src="ikon/${INGIN[ingin][0]}.png" alt="">`;gelembung_.setAttribute('aria-label',INGIN[ingin][2]);gelembung_.hidden=false;
  nada(700,1100,.15,0,'sine',.25);if(siapBicara&&!amp&&!sibuk)ngomong(INGIN[ingin][2])}
gelembung_.onclick=()=>{if(!ingin)return;audio();siapBicara=true;const [, r, ucap]=INGIN[ingin];ngomong(ucap);
  if(r!==ruang)pindah(r);
  if(ingin==='joget')joget();else if(ingin==='main')tangkisBola();else if(ingin==='elus')say('Usap kepalaku ya!')};
function catatMisi(jenis){if(jenis!==ingin)return;ingin=null;gelembung_.hidden=true;tIngin=0;
  setTimeout(()=>{const n=(S.stiker||0);S.stiker=n+1;hud();const x=STIKER[n%STIKER.length];
    const d=document.createElement('div');d.className='stikerBaru';d.textContent=x;document.body.append(d);
    d.animate([{transform:'translate(-50%,-50%) scale(0) rotate(-40deg)'},{transform:'translate(-50%,-50%) scale(1.25) rotate(8deg)',offset:.3},{transform:'translate(-50%,-50%) scale(1)',offset:.65},{transform:'translate(calc(-50% - 42vw),calc(-50% - 42vh)) scale(.15)'}],{duration:2200,easing:'ease-in-out',fill:'forwards'}).onfinish=()=>d.remove();
    say('Horeee! Stiker baru!',2500);anime('terima');hambur(['⭐','🎉','💖'],16,'kepala');[523,659,784,1046,1318].forEach((f,i)=>nada(f,f,.2,i*.11,'triangle',.4));lencana()},1400)}
/* gelembung mengikuti kepala; keinginan baru muncul setelah jeda */
function gerakIngin(dt){if(!S.kenal||main||tidur||rebah||!$('lembar').hidden){gelembung_.style.visibility='hidden';return}
  if(!ingin){if((tIngin+=dt)>25)inginBaru();return}
  const [x,y]=layar('kepala',.27);gelembung_.style.visibility=aksi?'hidden':'visible';
  gelembung_.style.transform=`translate(${max(84,min(stage.clientWidth-176,x+58))}px,${max(10,y-112)}px)`}
function lencana(){$('nMisi').textContent=S.stiker||''}
function bukaMisi(){audio();if(main)return;const n=S.stiker||0;
  lembar(`<h2>Stikerku</h2><small style="opacity:.6">Versi 37</small>${(()=>{let d=[];try{d=JSON.parse(localStorage.getItem('rayya-galat')||'[]')}catch(x){}return d.length?`<small style="opacity:.7;text-align:left;word-break:break-word">Catatan galat (foto lalu kirim):<br>${d.map(x=>x.replace(/[<>&]/g,' ')).join('<br>')}</small>`:''})()}<div class="album">${STIKER.map((x,i)=>`<div class="${i<n?'ada':''}">${i<n?x:'?'}</div>`).join('')}</div><button class="besar" data-x>Tutup</button>`);
  if(siapBicara)ngomong(n?'Ini stikerku. Ada '+n+' stiker.':'Belum ada stiker. Penuhi permintaanku ya.');
  $('isiLembar').querySelector('[data-x]').onclick=()=>{$('lembar').hidden=true}}
$('bMisi').onclick=bukaMisi;
/* perkenalan singkat, hanya sekali */
function kenalan(i=0){const K=[['👆','Sentuh Rayya','Ketuk kepala, pipi, atau perutku.'],['🎤','Ajak bicara','Ketuk mikrofon, lalu bicara. Rayya akan menirukanmu.'],['💭','Turuti Rayya','Ketuk gelembung di dekat kepalaku, lalu dapatkan stiker.']];
  const [ikon,judul,teks]=K[i];lembar(`<div style="font-size:72px;line-height:1.1">${ikon}</div><h2>${judul}</h2><div>${teks}</div><button class="besar" data-a>${i<2?'Lanjut':'Ayo main!'}</button>`);
  if(siapBicara)ngomong(judul+'. '+teks);
  $('isiLembar').querySelector('[data-a]').onclick=()=>{audio();siapBicara=true;if(i<2)kenalan(i+1);else{$('lembar').hidden=true;S.kenal=true;hud()}}}
setTimeout(()=>{if(!S.kenal)kenalan()},600);

/* latar dirender di Blender dengan kamera yang sama: mendatar, jarak 2,9 × tinggi tokoh, lebar bingkai 3 × tinggi.
   Di gambar, titik lantai di bawah kaki tokoh ada di tengah, pada 72,5% dari atas. */
let dIsi=0;
function gambarRuang(w,h,lt){
  const el=$('ruang');let im=el.firstElementChild;
  if(!im){im=document.createElement('img');im.alt='';im.draggable=false;el.append(im)}
  const nama='ruang/'+ruang+'.jpg';if(im.getAttribute('src')!==nama)im.src=nama;
  /* piksel layar untuk satu tinggi tokoh pada bidang tokoh */
  const t=Math.tan(cam.fov*PI/360),pxH=H*h/(2*t*(bidik?bidik.d:H*2.9));
  let lebar=max(3*pxH,w);lebar=max(lebar,lt/.725*1.5,(h-lt)/.275*1.5);const tinggi=lebar/1.5;
  Object.assign(im.style,{width:lebar+'px',height:tinggi+'px',left:(w-lebar)/2+'px',top:lt-tinggi*.725+'px'});
  el.classList.toggle('gelap',!!tidur);pasangRumah()}
const IKON={'🛝':'ayunan','🍎':'apel','🍌':'pisang','🍚':'nasi','🥛':'susu','🍜':'mie','🍦':'eskrim','🛋️':'sofa','🍽️':'piring','🚿':'mandi','🛏️':'kasur','🌳':'pohon','💃':'joget','🕺':'salto','🍒':'joget','👊':'tinju','🦵':'sepatu','🤸':'salto','🌀':'putar','⚽':'bola','🥋':'silat','👕':'baju','🧼':'sabun','💡':'lampu','☀️':'matahari','✖️':'tutup'};
const gbr=ikon=>IKON[ikon]?`<img src="ikon/${IKON[ikon]}.png" alt="" draggable="false">`:ikon;
function tombol(ikon,nama,fn,aktif){const b=document.createElement('button');b.type='button';b.innerHTML=`<b>${gbr(ikon)}</b><span>${nama}</span>`;if(aktif)b.setAttribute('aria-pressed','true');b.onclick=fn;$('pilih').append(b)}
let lemari=false,silatBuka=false,silatLain=false;
/* jurus disusun dari pose kunci; perpindahannya dilebur halus */
const KUDA={pLz:-.24,pRz:.24,pLx:-.28,pRx:-.28,lL:.55,lR:.55,y:-.05,aLx:-.55,aRx:-.55,aLz:-.12,aRz:.12,sLx:-2,sRx:-2,sLz:.3,sRz:-.3,bx:.08};
const P=o=>({...KUDA,...o});
const POSE={
  salam:{aLx:-.7,aRx:-.7,aLz:.34,aRz:-.34,sLx:-1.5,sRx:-1.5,sLz:.5,sRz:-.5,bx:.22,kx:.12},
  kuda:P({}),
  tarikKiri:P({ry:.5,by:-.16,dy:-.2,gy:-.1,bx:.04,aLx:.12,sLx:-2.3,aLz:-.34,sLz:.2,aRx:-.75,sRx:-2.05,ky:.16,lL:.66,lR:.66}),
  tinjuKiri:P({ry:.72,by:.18,dy:.26,gy:.16,bx:.14,dx:.08,z:.06,aLx:-1.36,sLx:-.34,sLz:.16,aLz:-.03,aRx:-.4,sRx:-2.25,sRz:-.35,ky:-.24,kx:.07,lL:.72,lR:.4,pLx:-.42,pRx:-.14}),
  tarikKanan:P({ry:-.5,by:.16,dy:.2,gy:.1,bx:.04,aRx:.12,sRx:-2.3,aRz:.34,sRz:-.2,aLx:-.75,sLx:-2.05,ky:-.16,lL:.66,lR:.66}),
  tinjuKanan:P({ry:-.72,by:-.18,dy:-.26,gy:-.16,bx:.14,dx:.08,z:.06,aRx:-1.36,sRx:-.34,sRz:-.16,aRz:.03,aLx:-.4,sLx:-2.25,sLz:.35,ky:.24,kx:.07,lR:.72,lL:.4,pRx:-.42,pLx:-.14}),
  angkat:{ry:-.9,pRx:-1.35,lR:1.7,pLx:-.08,lL:.2,aLx:-.6,sLx:-1.8,aRx:.3,sRx:-1.2,aLz:-.3,aRz:.3,bx:-.08},
  depak:{ry:-1.1,pRx:-1.6,lR:.24,pLx:.05,lL:.15,aLx:-.9,sLx:-1.4,aRx:.7,sRx:-.4,aLz:-.35,aRz:.35,bx:-.3},
  angkatSamping:{pRz:.6,pRx:-.5,lR:1.5,lL:.2,bz:.1,aLz:-.7,aRz:.5,sLx:-1.2,sRx:-1.2},
  samping:{pRz:1.45,lR:.24,lL:.1,bz:.42,kz:-.3,aLz:-1.3,aRz:.45,sRx:-1.4,y:.01},
  tangkis:P({aLx:-1.4,sLx:-1.6,sLz:.9,aRx:-.3,sRx:-2.1,by:.3,ry:.3}),
  cakar:P({aLx:-.95,aRx:-.95,sLx:-1.55,sRx:-1.55,aLz:-.55,aRz:.55,sLz:.3,sRz:-.3,bx:.2,kx:-.1,y:-.09,lL:.85,lR:.85,pLx:-.45,pRx:-.45}),
  cakarKiri:P({ry:.4,by:.2,dy:.25,aLx:-1.45,sLx:-.55,aLz:.12,aRx:-.7,sRx:-1.9,aRz:.4,bx:.26,dx:.1,y:-.09,lL:.85,lR:.7,pLx:-.6,z:.07}),
  cakarKanan:P({ry:-.4,by:-.2,dy:-.25,aRx:-1.45,sRx:-.55,aRz:-.12,aLx:-.7,sLx:-1.9,aLz:-.4,bx:.26,dx:.1,y:-.09,lR:.85,lL:.7,pRx:-.6,z:.07}),
  bangau:{pRx:-1.25,lR:1.95,lL:.14,pLx:-.07,aLz:-2.25,aRz:2.25,sLz:-.45,sRz:.45,sLx:-.2,sRx:-.2,bx:-.04,kx:-.08},
  bangauKepak:{pRx:-1.35,lR:2,lL:.18,pLx:-.09,aLz:-1.3,aRz:1.3,sLz:.25,sRz:-.25,sLx:-.25,sRx:-.25,bx:.04},
  depakKiri:{ry:1.1,pLx:-1.6,lL:.24,pRx:.05,lR:.16,aRx:-.9,sRx:-1.4,aLx:.7,sLx:-.4,aRz:.35,aLz:-.35,bx:-.3},
  monyet:P({bx:.38,kx:-.25,y:-.13,lL:1.15,lR:1.15,pLx:-.65,pRx:-.65,aLx:-.3,aRx:-.3,aLz:-.45,aRz:.45,sLx:-.5,sRx:-.5}),
  garuk:P({bx:.3,kz:.22,y:-.12,lL:1.1,lR:1.1,pLx:-.6,pRx:-.6,aRz:2.25,sRz:1.25,sRx:-.3,aLx:-.75,sLx:-1.5,aLz:.1,by:.2}),
  lompatMonyet:{y:.13,aLz:-2.3,aRz:2.3,sLz:-.7,sRz:.7,pLx:-.8,pRx:-.8,lL:1.3,lR:1.3,kx:-.1},
  kembang:{aLz:-1.5,aRz:1.5,sLx:-.3,sRx:-.3,sLz:.3,sRz:-.3,bx:-.05,kx:-.08,lL:.15,lR:.15,pLx:-.07,pRx:-.07},
  gemulaiKiri:{ry:.35,by:.3,dy:.2,aLz:-2.35,sLz:-.6,aRx:-1,sRx:-1.3,aRz:.1,sRz:-.7,ky:-.25,kz:-.14,lL:.5,pLx:-.3,y:-.04,x:-.03},
  gemulaiKanan:{ry:-.35,by:-.3,dy:-.2,aRz:2.35,sRz:.6,aLx:-1,sLx:-1.3,aLz:-.1,sLz:.7,ky:.25,kz:.14,lR:.5,pRx:-.3,y:-.04,x:.03},
  terbang:{y:.2,ry:-1.1,pRx:-1.6,lR:.24,pLx:-.3,lL:1.7,aLx:-1.1,sLx:-1.2,aRx:.6,sRx:-.5,aLz:-.5,aRz:.5,bx:-.25},
  sapu:P({lL:1.2,lR:1.2,pLx:-.7,pRx:-.7,y:-.13,aLz:-1.5,aRz:1.5,sLx:-.2,sRx:-.2,sLz:0,sRz:0})};
const JURUS={
  monyet:[[0,'kuda'],[.4,'monyet'],[.8,'garuk'],[1.05,'monyet'],[1.3,'garuk'],[1.6,'monyet'],[1.9,'lompatMonyet'],[2.2,'monyet'],[2.4,'cakarKiri',1],[2.6,'cakarKanan',1],[2.9,'garuk'],[3.4,'salam'],[3.9,null]],
  pencak:[[0,'salam'],[.7,'salam'],[1.3,'kembang'],[2,'gemulaiKiri'],[2.8,'gemulaiKanan'],[3.6,'kembang'],[4.2,'kuda'],[4.8,'salam'],[5.6,'salam'],[6.1,null]],
  beruntun:[[0,'kuda'],[.4,'angkat'],[.56,'depak',1],[.78,'angkat'],[.92,'depak',1],[1.14,'kuda'],[1.4,'depakKiri',1],[1.66,'kuda'],[1.84,'depakKiri',1],[2.1,'kuda'],[2.35,'angkatSamping'],[2.5,'samping',1],[2.85,'kuda'],[3.4,null]],
  terbang:[[0,'kuda'],[.5,'sapu'],[.85,'lompatMonyet'],[1.05,'terbang',1],[1.4,'terbang'],[1.7,'sapu'],[2.1,'kuda'],[2.6,'salam'],[3.1,null]],
  pamungkas:[[0,'salam'],[.6,'gemulaiKiri'],[1.1,'gemulaiKanan'],[1.6,'cakar'],[1.85,'cakarKiri',1],[2.05,'cakarKanan',1],[2.3,'tangkis'],[2.5,'tinjuKiri',1],[2.7,'tinjuKanan',1],[2.95,'sapu'],[3.3,'lompatMonyet'],[3.5,'terbang',1],[3.85,'sapu'],[4.2,'tangkis'],[4.55,'samping',1],[5,'bangau'],[5.6,'kembang'],[6.1,'salam'],[6.8,'salam'],[7.3,null]],
  blokTinjuKiri:[[0,'kuda'],[.02,'tinjuKanan'],[.3,'tinjuKanan'],[.55,'kuda'],[.7,null]],
  blokTinjuKanan:[[0,'kuda'],[.02,'tinjuKiri'],[.3,'tinjuKiri'],[.55,'kuda'],[.7,null]],
  blokTendangKiri:[[0,'angkat'],[.02,'depak'],[.32,'depak'],[.55,'kuda'],[.7,null]],
  blokTendangKanan:[[0,'angkat'],[.02,'depakKiri'],[.32,'depakKiri'],[.55,'kuda'],[.7,null]],
  harimau:[[0,'kuda'],[.35,'cakar'],[.95,'cakar'],[1.15,'cakarKiri',1],[1.35,'cakar'],[1.55,'cakarKanan',1],[1.75,'cakar'],[1.93,'cakarKiri',1],[2.11,'cakarKanan',1],[2.5,'cakar'],[3,'salam'],[3.6,null]],
  bangau:[[0,'salam'],[.6,'bangau'],[1.2,'bangauKepak'],[1.7,'bangau'],[2.2,'bangauKepak'],[2.7,'bangau'],[3.1,'angkat'],[3.3,'depak',1],[3.65,'kuda'],[4.1,'salam'],[4.7,null]],
  putar:[[0,'kuda'],[.45,'tangkis'],[.75,'angkatSamping'],[1.1,'samping',1],[1.6,'samping'],[1.9,'angkatSamping'],[2.15,'kuda'],[2.4,'tinjuKanan',1],[2.65,'kuda'],[3,'salam'],[3.5,null]],
  pukul:[[0,'kuda'],[.4,'kuda'],[.62,'tarikKiri'],[.8,'tinjuKiri',1],[.94,'tinjuKiri'],[1.2,'kuda'],[1.4,'tarikKanan'],[1.58,'tinjuKanan',1],[1.72,'tinjuKanan'],[1.98,'kuda'],[2.14,'tarikKiri'],[2.3,'tinjuKiri',1],[2.42,'tarikKanan'],[2.6,'tinjuKanan',1],[2.78,'tinjuKanan'],[3.15,'kuda'],[3.7,null]],
  tendang:[[0,'kuda'],[.45,'kuda'],[.72,'angkat'],[.9,'depak',1],[1.2,'angkat'],[1.5,'kuda'],[1.85,'angkatSamping'],[2.05,'samping',1],[2.45,'angkatSamping'],[2.75,'kuda'],[3.2,null]],
  jurus:[[0,'salam'],[.8,'salam'],[1.2,'kuda'],[1.5,'tangkis'],[1.62,'tarikKanan'],[1.78,'tinjuKanan',1],[1.92,'tarikKiri'],[2.08,'tinjuKiri',1],[2.35,'kuda'],[2.6,'angkat'],[2.8,'depak',1],[3.1,'angkat'],[3.4,'sapu'],[3.9,'sapu'],[4.2,'kuda'],[4.45,'angkatSamping'],[4.65,'samping',1],[5.1,'angkatSamping'],[5.4,'tangkis'],[5.65,'tinjuKiri',1],[5.9,'kuda'],[6.3,'salam'],[7.1,'salam'],[7.6,null]]};
let langkah=0;
/* [nama, latihan yang dibutuhkan, warna, jurus yang terbuka] */
const SABUK=[['putih',0,'#f4f4f4'],['kuning',10,'#ffd23f',['monyet','🐒','Monyet']],['hijau',25,'#3f9d5a',['pencak','🙏','Pencak']],['biru',45,'#2f6fd0',['beruntun','⚡','Beruntun']],['cokelat',70,'#8a5230',['terbang','🦅','Terbang']],['hitam',100,'#1c1c1f',['pamungkas','🔥','Pamungkas']]];
const sabuk=()=>{let n=0;while(n<SABUK.length-1&&(S.latihan||0)>=SABUK[n+1][1])n++;return n};
function tambahLatihan(k){const lama=sabuk();S.latihan=(S.latihan||0)+k;const baru=sabuk();warnaSabuk();
  if(baru>lama){setTimeout(()=>{say(`Naik ke sabuk ${SABUK[baru][0]}! Jurus baru terbuka.`,4500);hambur(['🎉','⭐','🥋'],18,'kepala');[523,659,784,1046,1318].forEach((f,i)=>nada(f,f,.22,i*.12,'triangle',.4));isi()},600)}
  else{hud();if(silatBuka)isi()}}
/* sabuk di pinggang: lingkar, simpul, dan dua ujung menjuntai */
const bahanSabuk=new T.MeshStandardMaterial({color:'#f4f4f4',roughness:.7}),ikatSabuk=new T.Group();
{const y=bone.paha_L.getWorldPosition(new T.Vector3()).y+H*.055,z=bone.paha_L.getWorldPosition(new T.Vector3()).z,m=(geo,x,y_,z_,rz=0)=>{const o=new T.Mesh(geo,bahanSabuk);o.position.set(x,y_,z_);o.rotation.z=rz;o.castShadow=true;ikatSabuk.add(o);return o};
  const lingkar=m(new T.CylinderGeometry(H*.099,H*.101,H*.03,36,1,true),0,y,z);lingkar.scale.z=.82;bahanSabuk.side=T.DoubleSide;
  const dpn=z+H*.086;m(new RoundedBoxGeometry(H*.036,H*.034,H*.02,3,H*.008),0,y,dpn);
  m(new RoundedBoxGeometry(H*.022,H*.085,H*.008,2,H*.003),-H*.022,y-H*.048,dpn+H*.006,-.22);m(new RoundedBoxGeometry(H*.022,H*.075,H*.008,2,H*.003),H*.022,y-H*.043,dpn+H*.008,.26);
  scene.add(ikatSabuk);ikatSabuk.updateMatrixWorld(true);bone.pinggul.attach(ikatSabuk);ikatSabuk.visible=false}
function warnaSabuk(){bahanSabuk.color.set(SABUK[sabuk()][2])}
warnaSabuk();
/* tangkis bola: ketuk layar tepat saat bola sampai di lingkaran */
function tangkisBola(){if(!bangun())return;audio();
  const bola_=bolaM.clone();bola_.visible=false;scene.add(bola_);const tanda_=document.createElement('div');tanda_.className='sasaran';tanda_.hidden=true;stage.append(tanda_);
  let ke=0,kena_=0,beruntun=0,b=null,jeda_=1.4;aksi=null;say('Ketuk layar saat bola masuk lingkaran!',3500);
  const usai=()=>{scene.remove(bola_);tanda_.remove();skor.hidden=true;main=null;isi();ubah({senang:min(25,kena_*3),energi:-2,bersih:-4});catatMisi('main');mulai('joget',3);say(`${kena_} dari 6 bola tertangkis.`,4000)};
  main={tick(now,dt){
      skor.hidden=false;skor.textContent=`⚽ ${ke}/6  ⭐ ${kena_}${beruntun>2?'  🔥'+beruntun:''}`;
      if(!b){if((jeda_-=dt)>0)return;if(ke>=6){usai();return}ke++;const sisi=random()<.5?-1:1,tinggi=random()<.5?'tendang':'tinju';
        b={sisi,tinggi,t:0,lama:max(1.8,2.5-ke*.1),x:sisi*H*.14,y:H*(tinggi==='tinju'?.58:.3),pukul:0,lepas:false};bola_.visible=true;nada(300,520,.15,0,'sine',.25);
        const [px,py]=[b.x,b.y],v=new T.Vector3(px,py,H*.2).project(cam);tanda_.style.transform=`translate(${(v.x+1)/2*stage.clientWidth-37}px,${(1-v.y)/2*stage.clientHeight-37}px)`;tanda_.hidden=false}
      b.t+=dt;
      if(b.pukul){const k=b.t-b.pukul;bola_.position.set(b.x+b.sisi*H*k*1.6,b.y+H*(k*1.5-k*k*1.6),H*(.2-k*.6));if(k>.8){b=null;bola_.visible=false;jeda_=.35}}
      else{const k=b.t/b.lama;bola_.position.set(b.x+b.sisi*H*.27*(1-k),b.y+sin(min(1,k)*PI)*H*.14,H*.2);bola_.rotation.z+=dt*8*b.sisi;tanda_.classList.toggle('siap',abs(b.t-b.lama)<.45);
        if(b.t>b.lama+.55){beruntun=0;tanda_.hidden=true;nada(400,300,.2,0,'sine',.25);say('Ups! Coba lagi.',900);b=null;bola_.visible=false;jeda_=.8}}},
    ketuk(){if(!b||b.pukul||b.lepas)return;const selisih=b.t-b.lama;
      mulai('silat_blok'+(b.tinggi==='tinju'?'Tinju':'Tendang')+(b.sisi<0?'Kiri':'Kanan'),.7);langkah=9;if(!anime('kaget'))suku(560,360,1100,.12,0,.5);
      if(abs(selisih)<.5){b.pukul=b.t;kena_++;beruntun++;tanda_.hidden=true;nada(180,70,.14,0,'square',.35);nada(700,1100,.16,.05,'triangle',.3);hambur([abs(selisih)<.09?'🌟':'💥'],abs(selisih)<.09?6:3,'dada');if(abs(selisih)<.09)say('Sempurna!',700);tambahLatihan(1)}
      else{b.lepas=true;beruntun=0;say(selisih<0?'Terlalu cepat!':'Terlambat!',700)}}};
  isi()}
function silat(n){if(!bangun())return;audio();const u=JURUS[n]||[[1,null]];mulai('silat_'+n,u[u.length-1][0]);langkah=0;tambahLatihan(1);catatMisi('silat');
  if(n==='harimau'){suku(300,180,500,.5,.3,.6);}
  const UCAP={monyet:'Jurus monyet! Uu aa uu aa!',pencak:'Salam pencak silat.',beruntun:'Tendangan beruntun!',terbang:'Tendangan terbang! Hiyaaa!',pamungkas:'Jurus pamungkas sabuk hitam!'};
  if(n==='monyet')for(let i=0;i<6;i++)suku(i%2?820:520,i%2?520:820,1200,.12,i*.17,.45);
  say(n==='blok'?'Tangkis! Tidak kena!':UCAP[n]?UCAP[n]:n==='harimau'?'Jurus harimau! Rawr!':n==='bangau'?'Jurus bangau. Lihat keseimbanganku!':n==='putar'?'Tendangan berputar!':n==='pukul'?'Hiyat! Terima pukulanku!':n==='tendang'?'Lihat tendanganku!':'Salam hormat. Ini jurusku.');ubah({senang:6,energi:-.6,bersih:-2})}
function geraSilat(q){if(KLIP[aksi.slice(6)]){const n=aksi.slice(6),kena=n==='pukul'?[.18,.47]:n==='tendang'?[.5]:n==='blok'?[.32]:n==='pencak'||n==='jurus'?[]:[.45];
  while(langkah<kena.length&&tAksi>=dAksi*kena[langkah]){langkah++;if(!anime('kaget'))suku(520+random()*120,330,1100,.14,0,.6);nada(200,60,.12,0,'square',.3);hambur(['💥'],1,n==='tendang'?'kaki_R':'tangan_R')}return}const u=JURUS[aksi.slice(6)];let i=0;while(i<u.length-2&&tAksi>=u[i+1][0])i++;
  const [t0,a]=u[i],[t1,b,pukulan]=u[i+1],u_=max(0,min(1,(tAksi-t0)/(t1-t0))),k=(u_+halus(u_))/2;
  const A=POSE[a]||null,B=b?POSE[b]:null;
  for(const key in q){const x=A?(A[key]||0)*(key==='y'?H:key==='z'?H:1):q[key],y=B?(B[key]||0)*(key==='y'?H:key==='z'?H:1):q[key];q[key]=x+(y-x)*k}
  if(i>=langkah){langkah=i+1;if(pukulan){if(!anime('kaget'))suku(520+random()*120,330,1100,.14,0,.6);setTimeout(()=>{nada(200,60,.12,0,'square',.3);const t=a&&b;hambur(['💥'],1,b.startsWith('tinju')?(b==='tinjuKiri'?'siku_L':'siku_R'):'lutut_R')},(t1-t0)*1000*.8)}}}
function isi(){
  const p=$('pilih'),geser=p.scrollLeft;p.textContent='';
  if(main)return;
  if(jogetBuka&&ruang==='main'){tombol('✖️','Tutup',()=>{jogetBuka=false;isi()});for(const [id,ikon,nama] of TARIAN)tombol(ikon,nama,()=>{tarian=id;joget()});p.scrollLeft=geser;return}
  if(silatBuka&&(ruang==='main'||ruang==='taman')){const n_=sabuk(),B=SABUK[n_],lanjut=SABUK[n_+1];
    tombol('✖️','Tutup',()=>{silatBuka=false;isi()});
    tombol('⚽','Tangkis',tangkisBola);
    for(const [ikon,nama,id] of [['👊','Pukul','pukul'],['🦵','Tendang','tendang'],['🤸','Salto','salto'],['🌀','Putar','putar']])tombol(ikon,nama,()=>variasi(id));
    p.scrollLeft=geser;return}
  if(ruang==='main'){
    tombol('🥋','Silat',()=>{silatBuka=true;isi()});tombol('💃','Joget',()=>{if(!bangun())return;tarian=TARIAN[giliranJoget++%TARIAN.length][0];joget()});tombol('👕','Baju',bukaLemari)}
  if(ruang==='taman'){tombol('🥋','Silat',()=>{silatBuka=true;isi()});tombol('🛝','Ayunan',naikAyunan);tombol('🤸','Lompat',()=>{if(!bangun())return;audio();mulai('lompat',1.2);nada(300,900,.3);anime('kaget');ubah({senang:4,energi:-.4})})}
  if(ruang==='dapur')for(const m of MAKAN)tombol(m[0],m[1],()=>makan(m));
  if(ruang==='mandi')tombol('🧼','Gosok',mandi);
  if(ruang==='kamar')tombol(tidur?'☀️':'💡',tidur?'Bangun':'Matikan',lampu);
  p.classList.toggle('banyak',p.children.length>7);p.scrollLeft=geser}
function pindah(r){
  if(r==='dapur')muatMakanan();
  if(main){say('Selesaikan dulu mainnya.');return}
  if(r===ruang)return;if(tidur)lampu();
  ruang=r;lemari=false;silatBuka=false;jogetBuka=false;aksi=null;busa.clear();
  for(const b of $('tab').children)b.setAttribute('aria-pressed',b.dataset.r===r);
  aturBenda();isi();ukur()}
for(const [r,i,n] of [['main','🛋️','Ruang'],['dapur','🍽️','Dapur'],['mandi','🚿','Mandi'],['kamar','🛏️','Kamar'],['taman','🌳','Taman']]){
  if(r==='main')$('tab').textContent='';
  const b=document.createElement('button');b.dataset.r=r;b.innerHTML=`<b>${gbr(i)}</b><span>${n}</span>`;b.setAttribute('aria-pressed',r===ruang);b.onclick=()=>{pindah(r);if(siapBicara)ngomong(n)};$('tab').append(b)}
const bangun=()=>{if(tidur){say('Rayya masih tidur.');return false}if(main){say('Selesaikan dulu mainnya.');return false}return true};

/* ---------- makan ---------- */
const MAKAN=[['🍎','Apel',3,20],['🍚','Nasi',6,34],['🍦','Es krim',7,14]];
function terbang(isi,x0,y0,x1,y1,ms){const d=document.createElement('div');d.className='terbang';d.textContent=isi;stage.append(d);d.animate([{transform:`translate(${x0}px,${y0}px) scale(1.2)`},{transform:`translate(${x1}px,${y1}px) scale(.7)`}],{duration:ms,easing:'ease-in',fill:'forwards'}).onfinish=()=>d.remove()}
/* makanan tampil besar, diangkat ke mulut tiga kali, dan berkurang tiap gigitan */
const SANTAP={'🍎':['apel',.25],'🍚':['nasi',.32],'🍦':['eskrim',.22]},GIGITAN=[.85,1.75,2.65];
/* model makanan 3D, tiga tahap gigitan untuk tiap jenis */
const modelMakanan={};
const muatMakanan=()=>{if(muatMakanan.sudah)return;muatMakanan.sudah=true;new GLTFLoader().load('makanan.glb',g_=>{for(const n of ['apel','nasi','eskrim'])modelMakanan[n]=[0,1,2].map(t=>{const o=g_.scene.getObjectByName(n+t);if(o){o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.frustumCulled=false}});o.visible=false;scene.add(o)}return o})},undefined,()=>{});};
setTimeout(muatMakanan,5000);
let santap=null;
const sendok=()=>{const d=document.createElement('div');d.className='sendok';d.innerHTML='<svg viewBox="0 0 120 120"><defs><linearGradient id="logam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#b9c4cd"/><stop offset="1" stop-color="#7f8c97"/></linearGradient></defs><path d="M52 62L104 112" stroke="url(#logam)" stroke-width="11" stroke-linecap="round"/><ellipse cx="38" cy="47" rx="31" ry="23" transform="rotate(42 38 47)" fill="url(#logam)"/><g fill="#fffdf4" stroke="#e8dfc4" stroke-width="1"><ellipse cx="30" cy="34" rx="9" ry="6"/><ellipse cx="44" cy="37" rx="9" ry="6" transform="rotate(30 44 37)"/><ellipse cx="34" cy="45" rx="9" ry="6" transform="rotate(-25 34 45)"/><ellipse cx="47" cy="49" rx="9" ry="6"/><ellipse cx="38" cy="29" rx="7" ry="5"/></g></svg>';return d};
function akhiriSantap(){if(!santap)return;for(const o of santap.model)o.visible=false;if(kulitTangan.morphTargetInfluences)kulitTangan.morphTargetInfluences[0]=0;if(santap.sdk)santap.sdk.remove();santap=null}
/* tangan memegang makanan: lengan diarahkan supaya telapak sampai di titik yang dituju */
const arahJari={};
for(const k of ['L','R']){const sk=meshes.find(o=>o.material.name==='Kulit').skeleton,tg=bone['tangan_'+k];
  arahJari[k]=tg.userData.arah.clone().transformDirection(sk.boneInverses[sk.bones.indexOf(tg)])}
function putarKe(b,dariArah,keArah,w){const d=new T.Quaternion().setFromUnitVectors(dariArah.normalize(),keArah.normalize()),
  dunia_=d.multiply(b.getWorldQuaternion(new T.Quaternion())),lokal=b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(dunia_);
  b.quaternion.slerp(lokal,w);b.updateMatrixWorld(true)}
function raih(k,tuju,w){const sisi=k==='L'?-1:1,atas=bone['lengan_'+k],siku=bone['siku_'+k],tg=bone['tangan_'+k],V=b=>b.getWorldPosition(new T.Vector3());
  tokoh.updateMatrixWorld(true);const S_=V(atas),a=V(siku).distanceTo(S_),b=V(tg).distanceTo(V(siku));
  /* pergelangan sedikit di bawah titik pegang, karena telapak masih menjulur ke atas */
  const arahTangan=new T.Vector3(-sisi*.45,.8,.35).normalize(),W=tuju.clone().addScaledVector(arahTangan,-H*.045);
  const ke=W.sub(S_),d=max(abs(a-b)+1e-3,min(a+b-1e-3,ke.length()));ke.normalize();
  const x=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(max(0,a*a-x*x)),kutub=new T.Vector3(sisi,-.7,.1);kutub.addScaledVector(ke,-kutub.dot(ke)).normalize();
  const E_=S_.clone().addScaledVector(ke,x).addScaledVector(kutub,h);
  putarKe(atas,V(siku).sub(S_),E_.clone().sub(S_),w);
  const tujuTangan=S_.clone().addScaledVector(ke,d);putarKe(siku,V(tg).sub(V(siku)),tujuTangan.sub(V(siku)),w);
  putarKe(tg,arahJari[k].clone().applyQuaternion(tg.getWorldQuaternion(new T.Quaternion())),arahTangan.clone(),w)}
function gerakSantap(){if(!santap)return;if(aksi!=='makan')return akhiriSantap();
  const w=stage.clientWidth,ht=stage.clientHeight;
  const layar_=v=>{const p_=v.clone().project(cam);return [(p_.x+1)/2*w,(1-p_.y)/2*ht]};
  const t=tAksi,sudah=GIGITAN.filter(g_=>t>=g_).length;
  if(sudah!==santap.sudah){santap.sudah=sudah;if(sudah){efek('bandpass',2400,1.2,.05,.45);efek('bandpass',1300,1.5,.1,.35,.05);efek('bandpass',2000,1.4,.06,.3,.16);hambur(['✨'],3,'kepala',.02)}}
  /* seberapa dekat ke mulut: 1 tepat saat digigit */
  let dekat_=0;for(const g_ of GIGITAN){const u=(t-g_)/.4;if(abs(u)<1)dekat_=max(dekat_,(1+Math.cos(u*PI))/2)}
  const muncul=min(1,t/.35),hilang=max(0,min(1,(dAksi-t)/.3)),skala=(.3+.7*muncul)*hilang;
  const n=santap.n,lw=H*santap.besar;
  const mulutW=bone.kepala.getWorldPosition(new T.Vector3());mulutW.y+=H*.085;mulutW.z+=H*.2;
  /* jarak pusat makanan di bawah mulut saat digigit */
  const turun=n==='apel'?lw*.55:n==='nasi'?lw*.42:lw*.68;
  const pusat=mulutW.clone();pusat.y-=turun+(1-dekat_)*H*(n==='nasi'?.06:.09);pusat.z+=lw*(n==='nasi'?.3:.18);
  santap.model.forEach((o,k)=>{o.visible=k===min(2,sudah);o.position.copy(pusat);o.scale.setScalar(lw*skala);
    o.rotation.set(n==='nasi'?.42+dekat_*.2:.06,n==='apel'?sin(t*3)*.12:sin(t*2)*.2,n==='apel'?dekat_*.2:n==='eskrim'?dekat_*.18:0)});
  const pegang=muncul*muncul*(3-2*muncul)*min(1,hilang*1.5);
  if(kulitTangan.morphTargetInfluences)kulitTangan.morphTargetInfluences[0]=pegang;
  if(n==='eskrim')raih('R',pusat.clone().add(new T.Vector3(.04*lw,-lw*.42,0)),pegang);
  else for(const k of ['L','R']){const sisi=k==='L'?-1:1;raih(k,pusat.clone().add(new T.Vector3(sisi*lw*(n==='nasi'?.52:.55),n==='nasi'?-lw*.08:-lw*.14,-H*.02)),pegang)}
  if(santap.sdk){const [mx,my]=layar_(mulutW),[,y]=layar_(pusat),sx=mx-22+(1-dekat_)*w*.08,sy=my-14+(1-dekat_)*(y-my);santap.sdk.style.transform=`translate(${sx}px,${sy}px) scale(${skala})`}}
function makan([ikon,nama,harga,gizi]){
  if(!bangun()||aksi==='makan')return;audio();
  if(S.kenyang>96){mulai('geleng',1.2);say('Sudah kenyang.');return}
  akhiriSantap();const [n,besar]=SANTAP[ikon],model=(modelMakanan[n]||[]).filter(Boolean);
  santap={n,besar,model,sudah:0,sdk:n==='nasi'?sendok():null};if(santap.sdk)stage.append(santap.sdk);
  mulai('makan',3.5);
  setTimeout(()=>{hambur(['💖','✨'],6,'kepala');if(!anime('terima'))hmm();catatMisi('makan');ubah({kenyang:gizi,senang:ikon==='🍦'?14:3,bersih:-3});say('Nyam! '+nama+'nya enak.')},3000)}

/* ---------- mandi ---------- */
const busa=new T.Group();scene.add(busa);const bahanGelembung=new T.SpriteMaterial({map:gbrGelembung,transparent:true,depthWrite:false});
function mandi(){if(!bangun()||aksi==='mandi')return;audio();
  for(let i=0;i<34;i++){const sp=new T.Sprite(bahanGelembung),sisi=i%2?1:-1,tinggi=random();
    sp.userData={x:sisi*H*(.13+random()*.22+(tinggi>.55?.1:0)),y:H*(.42+tinggi*.6),z:H*(.14+random()*.1),r:H*(.035+random()*random()*.085),f:random()*6};busa.add(sp)}
  mulai('mandi',LAMA_MANDI);say('Gosok gosok… wangi!');bunyiAir();tahap_=0}
const LAMA_MANDI=15;let tahap_=0;
/* tahapan mandi mengikuti waktu animasi, jadi tetap pas di HP yang lambat */
function tahapMandi(p){if(tahap_===0&&p>.33){tahap_=1;say('Gosok tangan, gosok kaki…');hambur(['🫧'],8,'badan',0);nada(500,900,.2,0,'sine',.2)}
  else if(tahap_===1&&p>.6){tahap_=2;say('Sekarang dibilas… byurr!');bunyiAir()}else if(tahap_===2&&p>.82){tahap_=3;bunyiAir()}}

/* ---------- tidur ---------- */
/* matikan lampu dulu, sesaat kemudian ranjang muncul dan Rayya berbaring */
let tRebah;
let tKuap=null;
const bunyiKuap=()=>{const b=bufAnime.kaget1;if(b&&S.suara&&!animeBunyi){animeBunyi=true;putar(b,.55).then(()=>animeBunyi=false)}};
function lampu(){audio();
  if(!tidur&&window.GERAK&&GERAK.klip.kuap){if(tKuap)return;mulai('kuap',4.6);say('Huaaah… ngantuk.');setTimeout(bunyiKuap,900);
    tKuap=setTimeout(()=>{tKuap=null;if(ruang==='kamar')tidurkan()},4500);return}
  tidurkan()}
function tidurkan(){tidur=!tidur;clearTimeout(tJubah);if(tidur)rupaSementara('piyama');else setTimeout(()=>{if(!tidur)rupa(bajuKini())},2500);aksi=null;busa.clear();clearTimeout(tRebah);$('malam').style.opacity=tidur?.82:0;
  const atur=()=>{rebah=tidur;$('malam').style.opacity=tidur?.28:0;aturBenda();ukur()};
  gelapkan();if(tidur){catatMisi('tidur');matikanMic(true);say('Selamat tidur…');anime('dadah');nada(500,250,.6);tRebah=setTimeout(atur,850)}else{ubah({energi:max(0,90-S.energi)}); /* bangun selalu segar, walau tidurnya sebentar */say('Selamat pagi!');anime('pagi');nada(350,800,.4);atur()}
  isi()}

/* ---------- main ---------- */
const skor=$('skor');
function joget(){if(!bangun())return;audio();mulai('joget',14);tKlip=0;klip=null;catatMisi('joget');say('Ayo joget '+TARIAN.find(t=>t[0]===tarian)[2]+'!');hambur(['🎵','🎶'],3,'kepala',.42);ubah({senang:14,energi:-.6})}

