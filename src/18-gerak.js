/* ---------- gerakan rekaman (Mixamo): rotasi tiap tulang relatif terhadap T-pose ---------- */
let GERAK={tulang:[],klip:{}};const KLIP={};
const INDUK={perut:'badan',dada:'perut',leher:'dada',kepala:'leher',bahu_L:'dada',bahu_R:'dada',lengan_L:'bahu_L',lengan_R:'bahu_R',siku_L:'lengan_L',siku_R:'lengan_R',tangan_L:'siku_L',tangan_R:'siku_R',lutut_L:'paha_L',lutut_R:'paha_R',kaki_L:'lutut_L',kaki_R:'lutut_R'};
/* lengan avatar terbuka miring (A), rekaman dibuat dari lengan mendatar (T) */
const keT={};
for(const k of ['L','R']){const sisi=k==='L'?-1:1,asalnya=new T.Vector3(sisi*.16,-1,0).normalize().applyQuaternion(lurus[k].clone().invert());
  keT[k]=new T.Quaternion().setFromUnitVectors(asalnya,new T.Vector3(sisi*.976,0,.22).normalize())}
const tinggiPinggul=bone.paha_L.getWorldPosition(new T.Vector3()).y;
const dunia={},qa=new T.Quaternion(),qb=new T.Quaternion(),pA=new T.Vector3(),pB=new T.Vector3();
let klip=null,tKlip=0,bobot=0;
/* ubun-ubun, supaya saat salto kepala tidak menembus lantai */
tokoh.updateMatrixWorld(true);
const ubun=(()=>{const p=bone.kepala.getWorldPosition(new T.Vector3());p.y=H*1.02;return bone.kepala.worldToLocal(p)})();
/* pangkal paha ikut berputar bersama pinggul, supaya celana tidak terlepas dari baju */
const pahaAsal={L:bone.paha_L.position.clone(),R:bone.paha_R.position.clone()},poros=bone.pinggul.position.clone();
const pahaKembali=()=>{for(const k of ['L','R'])bone['paha_'+k].position.copy(pahaAsal[k])};
const SELINGAN=['toleh','geser'];
/* berkas gerakan cukup besar, jadi diunduh setelah game tampil; sementara itu dipakai gerakan bawaan */
function pasangGerak(){if(!window.GERAK)return;GERAK=window.GERAK;
  for(const [n,k] of Object.entries(GERAK.klip)){let isi_=null;KLIP[n]={fps:k.fps,n:k.n,d:k.n/k.fps,p:k.p,get q(){if(!isi_){const h=atob(k.q),b=new Uint8Array(h.length);for(let i=0;i<h.length;i++)b[i]=h.charCodeAt(i);isi_=new Int16Array(b.buffer)}return isi_}};
    if(n.startsWith('g_')&&!/angry|dismissing/.test(n))SELINGAN.push(n);
    if(n.startsWith('c_')){const tombol_=/martelo_do_chau|to_au/.test(n)?'salto':/martelo|rasteira|pontera|queshada|meia|chapa_2/.test(n)?'tendang':/ginga|capoeira|troca/.test(n)?null:'putar';
      if(tombol_)VARIASI[tombol_].push(n)}}}
setTimeout(()=>{const sk_=document.createElement('script');sk_.src='gerak.js';sk_.onload=pasangGerak;document.body.append(sk_)},1200);
let seling='idle',selingUsai=0,selingNanti=performance.now()/1000+8,giliranSeling=0,giliranNgambek=0;
const NGAMBEK=['cubit','g_angry_gesture','g_dismissing_gesture'];
function klipUntuk(){if(rebah||tidur||main||ruang==='mandi')return null;const a=aksi||'';
  if(a==='joget')return KLIP[tarian]?tarian:'joget';
  if(a==='kuap')return 'kuap';
  if(a==='lompat')return 'lompat';if(a==='aduhKaki')return 'sakit';if(a==='pusing')return 'pusing';if(a==='geleng')return 'geleng';if(a.startsWith('cubit'))return tAksi>.55?(KLIP[NGAMBEK[giliranNgambek%3]]?NGAMBEK[giliranNgambek%3]:'cubit'):null;
  if(!a&&amp&&!dengar)return 'ngobrol';
  if(!a&&!dengar&&!amp){const u=performance.now()/1000;
    if(S.energi<20){const v=u%17;if(v>4&&v<10&&KLIP.kuap)return 'kuap';if(v>12&&KLIP.kantuk)return 'kantuk'}
    if(u>selingNanti){const d_=SELINGAN[giliranSeling++%SELINGAN.length];if(KLIP[d_]){seling=d_;selingUsai=u+min(5,KLIP[d_].d);selingNanti=selingUsai+7}else selingNanti=u+2}
    return u<selingUsai?seling:'idle'}
  if(a==='geli')return gelak>=3?'duduk':gelak===2?'tawa2':'tawa';
  if(a.startsWith('silat_')){const n=a.slice(6);return KLIP[n]?n:null}
  return null}
const bangku=new T.Group();bangku.visible=false;scene.add(bangku);
{const m=(geo,w,y)=>{const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:w,roughness:.85}));o.position.y=y;o.castShadow=o.receiveShadow=true;bangku.add(o)};
  m(new RoundedBoxGeometry(1,.42,1,4,.18),'#ff8fb1',.79);m(new RoundedBoxGeometry(.86,.6,.86,4,.14),'#7b5cd6',.3)}
/* geser Rayya ke dalam bila kepala, tangan, atau kakinya melewati tepi layar */
const titikJaga=new T.Vector3();let mundur=1;
function jagaBingkai(dt){if(rebah||main||!bidik||aksi==='ciluk'||aksi==='ayunan'){mundur=1;return}tokoh.updateMatrixWorld(true);
  let kiri=1e9,kanan=-1e9;const perNdc=cam.position.distanceTo(titikJaga.set(0,cam.position.y,0))*Math.tan(cam.fov*PI/360)*cam.aspect;
  const cek_=(v,r)=>{v.project(cam);kiri=min(kiri,v.x-r/perNdc);kanan=max(kanan,v.x+r/perNdc)};
  cek_(bone.kepala.getWorldPosition(titikJaga),H*.15);cek_(titikJaga.copy(ubun).applyMatrix4(bone.kepala.matrixWorld),H*.14);cek_(bone.pinggul.getWorldPosition(titikJaga),H*.09);
  for(const n of ['tangan_L','tangan_R','kaki_L','kaki_R'])cek_(bone[n].getWorldPosition(titikJaga),H*.05);
  const tepi=.97,perlu=max(1,min(2,mundur*(kanan-kiri)/(2*tepi)));
  /* kamera mundur cepat saat pose melebar, lalu maju pelan-pelan lagi */
  mundur+=(perlu-mundur)*min(1,dt*(perlu>mundur?9:2));
  const geser=kanan-kiri>2*tepi?-(kiri+kanan)/2:kiri<-tepi?-tepi-kiri:kanan>tepi?tepi-kanan:0;
  if(geser){tokoh.position.x+=geser*perNdc;bangku.position.x+=geser*perNdc;tokoh.updateMatrixWorld(true)}}
function terapkanKlip(dt){
  pahaKembali();
  const mau=klipUntuk();
  if(mau&&KLIP[mau]){if(mau!==klip){klip=mau;tKlip=0;if(bobot>.5)bobot=.35}else tKlip+=dt;bobot=min(1,bobot+dt/.3)}
  else{bobot=max(0,bobot-dt/.3);tKlip+=dt}
  if(!klip||bobot<=0||rebah)return;
  const K=KLIP[klip],nT=GERAK.tulang.length;
  let f=(aksi?tAksi-(aksi&&aksi.startsWith('cubit')?.55:0):tKlip)*K.fps;f=max(0,f);if(klip==='kuap')f=(aksi?tAksi/dAksi:min(1,tKlip/6))*(K.n-1);
  f=!aksi&&klip!=='kuap'||klip==='pusing'||klip==='sakit'?f%(K.n-1):min(f,K.n-1.001);
  const i=Math.floor(f),u=f-i,j=min(K.n-1,i+1),w=bobot*bobot*(3-2*bobot);
  GERAK.tulang.forEach((nm,b)=>{const a=(i*nT+b)*4,c=(j*nT+b)*4,q=dunia[nm]||(dunia[nm]=new T.Quaternion());
    q.set(K.q[a],K.q[a+1],K.q[a+2],K.q[a+3]).normalize();qb.set(K.q[c],K.q[c+1],K.q[c+2],K.q[c+3]).normalize();q.slerp(qb,u);
    const m=nm.match(/^(lengan|siku|tangan)_([LR])$/);if(m)q.multiply(keT[m[2]])});
  /* gerak rekaman dibuat untuk orang dewasa: kepala diredam supaya wajah tetap terlihat */
  const geli_=klip==='tawa'||klip==='tawa2'||klip==='duduk',redamK=geli_?.85:klip==='idle'||klip==='toleh'||klip==='geser'||klip==='ngobrol'?.6:.4;
  /* batasi bungkuk dan dongak saat tertawa supaya wajahnya selalu terlihat */
  const batasi=(q,maks,acuan)=>{const sudut=q.angleTo(acuan);if(sudut>maks)q.slerp(acuan,1-maks/sudut)};
  if(geli_){batasi(dunia.badan,.28,qb.identity());batasi(dunia.perut,.14,dunia.badan);batasi(dunia.dada,.2,dunia.badan);dunia.perut.slerp(dunia.badan,.6);dunia.dada.slerp(dunia.badan,.6)}
  dunia.leher.slerp(dunia.dada,redamK);dunia.kepala.slerp(dunia.dada,redamK);
  if(geli_||klip==='kuap'){batasi(dunia.kepala,.38,qb.identity());batasi(dunia.leher,.3,qb.identity())}
  /* wajah selalu terlihat: kecuali saat jungkir balik, kepala tidak boleh menunduk atau mendongak jauh */
  {const atas_=new T.Vector3(0,1,0).applyQuaternion(dunia.kepala);
    if(atas_.y>.45&&klip!=='duduk'&&klip!=='kantuk'){const depan=new T.Vector3(0,0,1).applyQuaternion(dunia.kepala),angguk=Math.asin(max(-1,min(1,depan.y))),mau=max(-.05,min(.07,angguk));
      if(mau!==angguk){const datar=new T.Vector3(depan.x,0,depan.z).normalize(),baru=datar.multiplyScalar(Math.cos(mau));baru.y=sin(mau);
        const putar_=new T.Quaternion().setFromUnitVectors(depan,baru);dunia.kepala.premultiply(putar_);dunia.leher.premultiply(new T.Quaternion().slerp(putar_,.5))}}}
  for(const k of ['L','R'])dunia['tangan_'+k].slerp(dunia['siku_'+k],.6);
  /* bahu hanya ikut separuh, supaya kaus di ketiak tidak tertarik robek */
  for(const k of ['L','R'])dunia['bahu_'+k].slerp(dunia.dada,.5);
  const kepalaSaja=klip==='kantuk';
  for(const nm of GERAK.tulang){const t=bone[nm],r=rest[nm];if(!t||!r||kepalaSaja&&nm!=='leher'&&nm!=='kepala')continue;const induk=INDUK[nm];
    qa.copy(induk?dunia[induk]:qb.identity()).invert().multiply(dunia[nm]);
    if(nm==='kepala'&&aksi!=='joget')qa.premultiply(qb.setFromEuler(E.set(.07,0,0)));
    if(nm==='kepala'&&!aksi&&klip==='idle')qa.premultiply(qb.setFromEuler(E.set(ly*.14,lx*.34,0)));
    qb.copy(r.p).invert().multiply(qa).multiply(r.p).multiply(r.q);t.quaternion.slerp(qb,w)}
  if(kepalaSaja)return;
  qa.identity().slerp(dunia.pinggul,w);for(const k of ['L','R'])bone['paha_'+k].position.copy(pahaAsal[k]).sub(poros).applyQuaternion(qa).add(poros);
  pA.fromArray(K.p[i]);pB.fromArray(K.p[j]);pA.lerp(pB,u);const lompat=pA.y>.04;
  const batas=(x,b)=>max(-b,min(b,x));pB.set(batas(pA.x*tinggiPinggul*.5,H*.06),pA.y*tinggiPinggul,batas(pA.z*tinggiPinggul*.45,H*.16));
  tokoh.position.lerp(pB,w);tokoh.rotation.y*=1-w;
  /* telapak tidak boleh tenggelam, dan tidak melayang saat tidak melompat */
  tokoh.updateMatrixWorld(true);let rendah=1e9;for(const [t,p] of tapak)rendah=min(rendah,vP.copy(p).applyMatrix4(t.matrixWorld).y);
  for(const k of ['L','R'])rendah=min(rendah,bone['tangan_'+k].getWorldPosition(vP).y-H*.03);
  rendah=min(rendah,vP.copy(ubun).applyMatrix4(bone.kepala.matrixWorld).y);
  if(rendah<0||!lompat)tokoh.position.y-=rendah*w;
  if(klip==='duduk'){tokoh.updateMatrixWorld(true);bone.pinggul.getWorldPosition(pB);const tinggi_=max(H*.08,pB.y-H*.075);bangku.position.set(pB.x,0,pB.z-H*.04);bangku.scale.set(H*.25*w,tinggi_,H*.2*w)}}

/* ---------- gerak ---------- */
let lalu=performance.now(),kedip=2;
const posP={},vel={},LAJU={ry:11,x:14,y:24,z:18,by:13,ky:11,kz:12};let pegasRebah=false;
const GAYA=[['Lompat kelinci! Hop hop!','🐰'],['Goyang pinggul!','💃'],['Gelombang tangan!','🌊'],['Putar-putar!','🌀'],['Dab!','😎']];
const gaya=()=>aksi==='joget'&&!(window.GERAK&&window.GERAK.klip.joget)?Math.floor(tAksi/2.8)%5:-1;let gayaLalu=-1;
/* diam tidak mematung: sesekali menoleh, memiringkan kepala, mengayun tangan, berjinjit */
let iseng=null,tIseng=0,jeda=3;
const tatap={x:0,y:0,sampai:0};
addEventListener('pointermove',e=>lihat(e),true);addEventListener('pointerdown',e=>lihat(e),true);
function lihat(e){tatap.x=max(-1,min(1,e.clientX/innerWidth*2-1));tatap.y=max(-1,min(1,e.clientY/innerHeight*2-1));tatap.sampai=performance.now()+1800}
let lx=0,ly=0;
const halus=x=>x*x*(3-2*x), lonceng=x=>sin(PI*max(0,min(1,x)));
/* kalau gerakannya tersendat, turunkan ketajaman lalu bayangan, sedikit demi sedikit */
const MUTU=[[2,1024],[1.5,1024],[1.25,512],[1,512],[1,0]];
let mutu=0;try{mutu=Math.max(0,Math.min(MUTU.length-1,+localStorage.getItem('rayya-mutu')||0)-1)}catch(e){}
function pasangMutu(){const [tajam,bayang]=MUTU[mutu];R.setPixelRatio(min(devicePixelRatio,tajam));
  sun.castShadow=bayang>0;if(bayang&&sun.shadow.mapSize.x!==bayang){sun.shadow.mapSize.set(bayang,bayang);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}ukur()}
if(innerWidth*innerHeight*Math.pow(Math.min(devicePixelRatio,2),2)>2600000)mutu=Math.max(mutu,2);
pasangMutu();
let ukurMulai=performance.now()+6000,ukurJumlah=0,ukurWaktu=0,ukurLalu=0;
function pantauMutu(now){const jeda=now-ukurLalu;ukurLalu=now;
  if(now<ukurMulai||jeda>250||document.hidden)return;
  ukurJumlah++;ukurWaktu+=jeda;if(ukurWaktu<3000)return;
  if(ukurWaktu/ukurJumlah>36&&mutu<MUTU.length-1){mutu++;pasangMutu();try{localStorage.setItem('rayya-mutu',mutu)}catch(e){}ukurMulai=now+1500}
  ukurJumlah=ukurWaktu=0}
/* iringan: berganti menurut kegiatan, mengecil saat Rayya bicara, dan berhenti begitu kegiatannya berhenti */
let iringan=null;
const LAGU_TARI={joget:'hiphop',macarena:'latin',maraschino:'ceria',goyang1:'goyang',goyang2:'goyang'};
const laguKini=()=>!S.suara||document.hidden?null:tidur?'tidur':aksi==='joget'?(LAGU_TARI[tarian]||'capoeira'):aksi==='mandi'?'mandi':/^silat_(?!blok[TK])/.test(aksi||'')&&!main?'silat':null;
function urusIringan(){if(!AC||AC.state!=='running'||!window.Musik)return;if(!iringan)iringan=Musik.pemain(AC,master);
  iringan.atur(laguKini());iringan.redam(!!(amp||ngoceh||sibuk));iringan.tik()}
/* Oyen, kucing teman Rayya: duduk di samping, ikut joget, tidur di kaki ranjang, mengeong saat diketuk */
const oyen=new T.Group();oyen.visible=false;scene.add(oyen);let oy=null,oySenang=0,oyKedip=2;
setTimeout(()=>{new GLTFLoader().load('kucing.glb',g_=>{const sc=g_.scene;sc.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false}});oyen.add(sc);
  oy={badan:sc.getObjectByName('badan'),kepala:sc.getObjectByName('kepala'),mata:sc.getObjectByName('mata'),pejam:sc.getObjectByName('pejam'),ekor:sc.getObjectByName('ekor')}},undefined,()=>{});},2500);
function meong(){getar_(720,900,1700,.16,0,.35);getar_(900,560,1100,.34,.15,.35)}
const dengkur=()=>{for(let i=0;i<14;i++)nada(78,62,.07,i*.08,'sawtooth',.16)};
let oyX=null,oySisi=-1,oyPindah=18,oyUsap=0,oyMakan=0,oyKetuk=0,oyKetukLalu=0,tekanKucing=null;
/* ikan untuk Oyen */
const ikan=new T.Group();ikan.visible=false;scene.add(ikan);
{const w=new T.MeshStandardMaterial({color:'#5cb8e6',roughness:.35}),b=new T.Mesh(new T.SphereGeometry(H*.05,20,14),w);b.scale.set(1.5,.8,.6);ikan.add(b);
  const e=new T.Mesh(new T.ConeGeometry(H*.035,H*.055,4),w);e.rotation.z=-PI/2;e.position.x=H*.09;ikan.add(e);
  const m=new T.Mesh(new T.SphereGeometry(H*.009,8,6),new T.MeshBasicMaterial({color:'#1c100c'}));m.position.set(-H*.04,H*.012,H*.03);ikan.add(m)}
function ketukKucing(){const kini_=performance.now();oyKetuk=kini_-oyKetukLalu<3000?oyKetuk+1:1;oyKetukLalu=kini_;
  if(oyKetuk>=3&&oyMakan<=0){oyKetuk=0;oyMakan=3.2;say('Oyen lapar, ini ikannya!',2200);for(let i=0;i<5;i++)efek('bandpass',1500,1.5,.07,.4,.7+i*.35);setTimeout(meong,2600);catatMisi('makan');return}
  if(oyMakan>0)return;oySenang=1.8;meong();say('Meong!',1500);hambur(['💖','🐾'],5,'pinggul',-.1);catatMisi('elus')}
function usapKucing(){if(oyUsap<=0){dengkur();say('Prrr… Oyen senang',1600);hambur(['💖','💕'],4,'pinggul',-.1);catatMisi('elus')}oyUsap=1.4}
const kenaKucing=e=>{if(!oy||!oyen.visible)return false;const r=R.domElement.getBoundingClientRect(),v=oyen.position.clone();v.y+=H*.13*oyen.scale.y/(H*.3);v.project(cam);
  return Math.hypot(e.clientX-r.left-(v.x+1)/2*r.width,e.clientY-r.top-(1-v.y)/2*r.height)<Math.max(44,r.height*.065)};
function gerakOyen(t,dt){oyen.visible=!!oy&&ruang!=='mandi'&&!main&&aksi!=='makan';if(!oyen.visible){ikan.visible=false;return}
  const setengah=cam.position.distanceTo(titikJaga.set(0,cam.position.y,0))*Math.tan(cam.fov*PI/360)*cam.aspect,tidurOy=rebah||tidur,joget_=aksi==='joget';
  const besar=H*(rebah?.24:.27),tepi_=min(H*.36,setengah-H*.13);oyen.scale.setScalar(besar);
  oySenang=max(0,oySenang-dt);oyUsap=max(0,oyUsap-dt);oyMakan=max(0,oyMakan-dt);
  /* sesekali berjalan ke sisi lain; mengejar bola yang dipantulkan */
  if((oyPindah-=dt)<0){oyPindah=20+random()*20;if(!aksi&&!tidurOy)oySisi=-oySisi}
  const kejar=bolaHidup>0&&ruang==='main'&&!tidurOy;
  let mau=kejar?max(-tepi_,min(tepi_,bolaMain.position.x-H*.12)):(aksi==='ayunan'?1:oySisi)*tepi_;
  if(oyMakan>0||oyUsap>0)mau=oyX===null?mau:oyX;
  if(oyX===null||rebah)oyX=mau;
  const selisih=mau-oyX,langkah_=max(-H*(kejar?.85:.34)*dt,min(H*(kejar?.85:.34)*dt,selisih));oyX+=langkah_;const jalan=abs(selisih)>H*.015;
  if(rebah)oyen.position.set(H*.42,H*.54,H*.2);else oyen.position.set(oyX,0,H*(kejar?.2:.13));
  const hadap=rebah?-.25:jalan?(selisih>0?1.05:-1.05):oyX<0?.32:-.32;oyen.rotation.y+=(hadap-oyen.rotation.y)*min(1,dt*7);
  let lompat_=0,goyang=0,miring=0;
  if(jalan){lompat_=abs(sin(t*(kejar?15:10)))*H*(kejar?.06:.028);miring=sin(t*(kejar?15:10))*.07}
  if(joget_){lompat_=abs(sin(t*PI*1.9))*H*.05;goyang=sin(t*PI*1.9)*.22;miring=sin(t*PI*1.9)*.12}
  if(oySenang>0)lompat_=abs(sin((1.8-oySenang)*PI*2.2))*H*.09*min(1,oySenang);
  oyen.position.y+=lompat_;oyen.rotation.z=miring;
  if((oyKedip-=dt)<-.14)oyKedip=1.8+random()*3;
  const merem=tidurOy||oySenang>0||oyUsap>0||oyKedip<0||oyMakan>0&&oyMakan<1;oy.mata.visible=!merem;oy.pejam.visible=merem;
  oy.badan.scale.y=tidurOy?.82+sin(t*1.6)*.025:1+sin(t*(oyUsap>0?14:2.4))*.012;
  const makan_=oyMakan>.6&&oyMakan<2.7;
  oy.kepala.position.y+=((tidurOy?.3:makan_?.36+abs(sin(t*9))*.04:.45)-oy.kepala.position.y)*min(1,dt*10);
  oy.kepala.rotation.x+=((makan_?.42:0)-oy.kepala.rotation.x)*min(1,dt*8);
  oy.kepala.rotation.z=tidurOy?.28:goyang+sin(t*.7)*.08+(oySenang>0?.25:0)+(oyUsap>0?sin(t*5)*.22:0);oy.kepala.rotation.y=tidurOy||makan_?0:sin(t*.43)*.22;
  oy.ekor.rotation.y=tidurOy?.15:sin(t*(joget_||oySenang>0||oyUsap>0||kejar?7:2.2))*.3;
  ikan.visible=oyMakan>.5;if(ikan.visible){const k=min(1,(3.2-oyMakan)*3);ikan.position.set(oyen.position.x+(oyX<0?1:-1)*H*.02,H*.05+(1-k)*H*.25,oyen.position.z+H*.14);ikan.scale.setScalar(max(.15,min(1,(oyMakan-.5)/1.8)))}}
