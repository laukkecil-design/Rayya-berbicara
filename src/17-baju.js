/* ---------- baju: lemari yang sama dengan avatar di Jalan-jalan Bandung ---------- */
const BAJU=[
  {id:'kaus',n:'Kaus 65',h:0,lg:'#f1ede5'},
  {id:'batik',n:'Batik',h:45,lg:'#1f3f7a',cl:'#d9c7a2',sp:'#7a4a2c',tas:'#7a4a2c'},
  {id:'kebaya',n:'Kebaya',h:80,lg:'#e58aa2',cl:'#6b3f25',sp:'#d9b03c',kembang:1,panjang:1,rok:1},
  {id:'biru',n:'Kaus biru',h:50,lg:'#1f5fc0',cl:'#e9e6dc',sp:'#1f5fc0'},
  {id:'denim',n:'Denim',h:65,lg:'#4a6f98',cl:'#22262b',sp:'#f4f1ea',tas:'#c4622c',panjang:1},
  {id:'ojek',n:'Jaket ojek',h:35,lg:'#1f8a4a',cl:'#22262b',sp:'#22262b',panjang:1},
  {id:'distro',n:'Hudi distro',h:55,lg:'#2b2d31',cl:'#5f7488',sp:'#f4f1ea',panjang:1},
  {id:'rajut',n:'Rajut',h:60,lg:'#b04f38',cl:'#d9c7a2',sp:'#7a4a2c',panjang:1},
  {id:'angkatan',n:'Angkatan',h:70,lg:'#23345f',cl:'#2b2a2c',sp:'#f4f1ea',panjang:1},
  {id:'jaslab',n:'Jas lab',h:70,lg:'#f4f5f3',cl:'#3b4a5a',sp:'#2f7ac4',panjang:1},
  {id:'piyama',n:'Piyama',h:0,lg:'#8fb4f5',cl:'#8fb4f5',sp:'#ffffff',panjang:1},
  {id:'jubah',n:'Jubah mandi',h:0,lg:'#ffc4d8',cl:'#ffc4d8',sp:'#ffffff',panjang:1,ikat:'#e8688f'},
  {id:'hujan',n:'Jas hujan',h:0,lg:'#ffd21f',cl:'#ffd21f',sp:'#e8485c',panjang:1,tudung:'#ffd21f'},
  {id:'dokter',n:'Dokter',h:0,lg:'#f7f9f8',cl:'#f7f9f8',sp:'#2b2d31',panjang:1,stetos:1},
  {id:'astronot',n:'Astronot',h:0,lg:'#eef1f6',cl:'#dfe4ec',sp:'#8d97a8',panjang:1,helm:1,ransel:1},
  {id:'mawar',n:'Putri Mawar',h:0,lg:'#ff8fbb',cl:'#ffe3ee',sp:'#e8487f',gaun:{rok:'panjang',lapis:'#ffc7dc',pita:'#e8487f',kepala:'tiara',tiara:'#f6c445',permata:'#ff4f8b',motif:'mawar',balon:1}},
  {id:'laut',n:'Putri Laut',h:0,lg:'#35c4c9',cl:'#d9f7f6',sp:'#1f8f9c',gaun:{rok:'panjang',lapis:'#a8ecee',pita:'#1f8f9c',kepala:'tiara',tiara:'#dfe9f2',permata:'#2fd0e0',motif:'ombak',mutiara:1,balon:1}},
  {id:'bintang',n:'Putri Bintang',h:0,lg:'#8a63e8',cl:'#e6dcff',sp:'#f6c445',gaun:{rok:'panjang',lapis:'#bda4ff',pita:'#f6c445',kepala:'tiara',tiara:'#f6c445',permata:'#ffffff',motif:'bintang',balon:1}},
  {id:'peri',n:'Peri',h:0,lg:'#6fd08c',cl:'#fff1e6',sp:'#3f9f63',gaun:{rok:'pendek',lapis:'#d6f7a8',pita:'#ff9ec4',kepala:'bunga',motif:'daun',sayap:'#bff4ff',balon:1}},
  {id:'balet',n:'Balerina',h:0,lg:'#ffb3cf',cl:'#ffeef4',sp:'#ff86ae',gaun:{rok:'tutu',lapis:'#ffd9e8',pita:'#ff5f96',kepala:'pita',motif:'titik'}},
  {id:'pelangi',n:'Pelangi',h:0,lg:'#ffffff',cl:'#cfe9ff',sp:'#ff7a7a',gaun:{rok:'panjang',lapis:'#ffffff',pita:'#8a63e8',kepala:'pelangi',motif:'pelangi',balon:1}},
  {id:'kebun',n:'Kebun Bunga',h:0,lg:'#ffd95a',cl:'#fff3d6',sp:'#f08c2e',gaun:{rok:'pendek',lapis:'#fff0a8',pita:'#4fae6a',kepala:'bunga',motif:'bunga',balon:1}},
  {id:'kelinci',n:'Kelinci',h:0,lg:'#fbf4f6',cl:'#fbf4f6',sp:'#ff9ec4',panjang:1,gaya:'lompat',kata:'Aku kelinci! Hop hop hop!'},
  {id:'panda',n:'Panda',h:0,lg:'#fbfbf8',cl:'#2a2a30',sp:'#2a2a30',panjang:1,lengan:'#2a2a30',gaya:'cakar',kata:'Aku panda yang lucu!'},
  {id:'dino',n:'Dino',h:0,lg:'#62c46b',cl:'#62c46b',sp:'#3f9a4b',panjang:1,gaya:'aum',kata:'Rawr! Aku dino kecil!'},
  {id:'lebah',n:'Lebah',h:0,lg:'#ffd21f',cl:'#2a2a30',sp:'#2a2a30',panjang:1,gaya:'terbang',kata:'Bzzz! Aku lebah madu!'},
  {id:'polisi',n:'Polisi',h:0,lg:'#2f4f8f',cl:'#1f2f55',sp:'#22262b',panjang:1,topi:1,gaya:'hormat',kata:'Priiit! Siap, polisi cilik!'},
  {id:'pemadam',n:'Pemadam',h:0,lg:'#e23b32',cl:'#c92f28',sp:'#2a2a30',panjang:1,topi:1,gaya:'hormat',kata:'Niu niu niu! Pemadam datang!'},
  {id:'koki',n:'Koki',h:0,lg:'#fbfbfb',cl:'#4a5568',sp:'#2b2d31',panjang:1,topi:1,gaya:'pipi',kata:'Masakan Rayya enak sekali!'}];
S.lemari=S.lemari||['kaus'];S.bajuId=S.bajuId||'kaus';
function bajuKini(){return BAJU.find(b=>b.id===S.bajuId)||BAJU[0]}
/* motif gaun */
function motifGaun(g,b){const O=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()},m=b.gaun.motif;
  if(m==='pelangi'){['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'].forEach((f,i)=>{g.fillStyle=f;g.fillRect(0,i*256/6,256,256/6+1)});return}
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const px=x*64+(y%2)*32+16,py=y*64+30;
    if(m==='mawar'){for(const [a,d] of [[-12,6],[12,6]]){g.fillStyle='#5fbf7a';g.beginPath();g.ellipse(px+a,py+d,8,4,a>0?.5:-.5,0,7);g.fill()}O(px,py,11,'#fff0f5');O(px,py,7.5,'#ff6fa3');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(px,py,4,0,5);g.stroke()}
    else if(m==='ombak'){g.strokeStyle='#e9fffd';g.lineWidth=4;g.beginPath();g.arc(px-10,py,11,PI,0);g.arc(px+12,py,11,PI,0);g.stroke();O(px+1,py+22,4,'#ffffff')}
    else if(m==='daun'){for(const a of [-.7,.7]){g.fillStyle=a<0?'#b9f08f':'#3f9f63';g.beginPath();g.ellipse(px+a*12,py,13,6,a,0,7);g.fill()}O(px,py+22,4,'#fff6b0')}
    else if(m==='titik'){O(px,py,5,'#fff');O(px+30,py+30,3,'#ff7fab')}
    else if(m==='bunga'){const f=['#ff6f91','#ffffff','#7fb8ff'][(x+y)%3];for(let j=0;j<5;j++)O(px+sin(j*1.257)*9,py+Math.cos(j*1.257)*9,6.5,f);O(px,py,5,'#f08c2e')}
    else{g.fillStyle=(x+y)%2?'#ffe06a':'#ffffff';g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,r=i%2?5:12;g.lineTo(px+Math.cos(a)*r,py+sin(a)*r)}g.fill();O(px+28,py+24,2.5,'#fff')}}}
/* motif kain digambar berulang supaya pas di bentuk kaus model */
function kain(b){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=b.lg;g.fillRect(0,0,256,256);
  const K=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},O=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  if(b.id==='batik')for(const [x,y] of [[50,56],[178,56],[114,184],[242,184],[-14,184]])for(let j=5;j>0;j--){const f=['#f4f1e6','#c9d8ec','#8fb0dc','#4f7fc4','#2f58a0'][j-1];for(const [a,d,r] of [[0,0,1],[-.8,.25,.7],[.8,.25,.7],[-.35,-.5,.7],[.45,-.45,.62]])O(x+a*34,y+d*34,r*34*j/6,f)}
  else if(b.id==='kebaya')for(let y=0;y<4;y++)for(let x=0;x<4;x++){const px=x*64+(y%2)*32+16,py=y*64+30,f=['#f7c3d0','#fff5f7','#c95a7a'][(x+y)%3];for(let j=0;j<5;j++)O(px+sin(j*1.257)*9,py+Math.cos(j*1.257)*9,6.5,f);O(px,py,4,'#e9b63c')}
  else if(b.id==='biru'){for(let x=0;x<256;x+=64)K(x,0,32,256,'#1a52a8');K(0,200,256,14,'#fff')}
  else if(b.id==='denim'){for(let i=0;i<2600;i++)K(random()*256,random()*256,2,6,random()>.5?'#ffffff24':'#1f345033');for(let y=30;y<256;y+=128)K(0,y,256,4,'#c98a3c')}
  else if(b.id==='ojek'){K(0,150,256,40,'#e9eeea');K(0,162,256,12,'#c9d2cc');K(0,0,256,36,'#17191a')}
  else if(b.id==='distro'){for(let i=0;i<900;i++)K(random()*256,random()*256,2,6,'#ffffff12');g.fillStyle='#f4f1ea';g.font='700 40px sans-serif';g.textAlign='center';g.fillText('BANDUNG',128,140)}
  else if(b.id==='rajut'){for(const y of [50,135,220]){K(0,y,256,24,'#e8d9b8');K(0,y+30,256,9,'#7a2f22')}for(let y=0;y<256;y+=10)for(let x=0;x<256;x+=14)K(x+(y/10%2)*7,y,4,8,'#00000018')}
  else if(b.id==='angkatan'){K(0,170,256,18,'#f0b429');K(0,194,256,9,'#fff')}
  else if(b.id==='jaslab'){K(126,0,4,256,'#d5d9d8');for(let y=30;y<256;y+=64)O(140,y,8,'#b9bfbe');K(40,90,56,5,'#cdd3d1')}
  else if(b.id==='piyama'){const bt=(x,y,r)=>{g.fillStyle='#fff3a8';g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};
    for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){bt(x+18,y+20,11);O(x+48,y+48,10,'#fff');O(x+53,y+45,9,b.lg)}}
  else if(b.id==='jubah')for(let y=0;y<256;y+=14)for(let x=0;x<256;x+=14)O(x+(y/14%2)*7,y,3.5,'#ffffffaa');
  else if(b.id==='hujan'){K(124,0,8,256,'#e0a800');for(let y=30;y<256;y+=64)O(140,y,9,'#e8485c');K(30,170,60,6,'#e0a800')}
  else if(b.id==='dokter'){K(126,0,4,256,'#cfd6d4');for(let y=30;y<256;y+=64)O(140,y,7,'#8a9aa6')}
  else if(b.id==='astronot'){K(0,150,256,14,'#ff8a2a');K(0,170,256,6,'#2f6fd0');for(let y=20;y<130;y+=36)K(0,y,256,2,'#cfd5df')}
  else if(b.gaun)motifGaun(g,b);
  else if(b.id==='lebah'){for(let y=24;y<256;y+=64)K(0,y,256,30,'#2a2a30')}
  else if(b.id==='dino'){for(let y=0;y<4;y++)for(let x=0;x<4;x++)O(x*64+(y%2)*32+14,y*64+26,8,'#4aa957')}
  else if(b.id==='pemadam'){for(const y of [96,224]){K(0,y-7,256,24,'#ffd21f');K(0,y,256,9,'#e9eef2')}}
  else if(b.id==='polisi'){for(let y=40;y<256;y+=80)O(128,y,7,'#f6c445');K(126,0,3,256,'#24406f')}
  else if(b.id==='koki'){for(let y=30;y<256;y+=64){O(96,y,7,'#4a5568');O(160,y,7,'#4a5568')}}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);t.flipY=false;return t}
const asal={};for(const n of ['Kaus','Celana','Sepatu'])if(mats[n])asal[n]={map:mats[n].map,c:mats[n].color.clone()};
/* bagian tambahan: lengan panjang, kain panjang, selempang, bunga cepol */
const bahanKain=new T.MeshStandardMaterial({color:'#fff',roughness:.85,side:T.DoubleSide}),bahanRok=new T.MeshStandardMaterial({color:'#6b3f25',roughness:.9,side:T.DoubleSide}),bahanTas=new T.MeshStandardMaterial({color:'#7a4a2c',roughness:.7});
const lenganPanjang=[],V3=()=>new T.Vector3();tokoh.updateMatrixWorld(true);
function tempel(mesh,tulang){mesh.castShadow=true;scene.add(mesh);mesh.updateMatrixWorld(true);bone[tulang].attach(mesh);return mesh}
function pipa(a,b,r1,r2,tulang){const d=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(r2,r1,d.length(),20,1,true),bahanKain);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return tempel(m,tulang)}
for(const k of ['L','R']){const bahu=bone['lengan_'+k].getWorldPosition(V3()),siku=bone['siku_'+k].getWorldPosition(V3()),arah=siku.clone().sub(bahu).normalize(),pergelangan=siku.clone().addScaledVector(arah,H*.098);
  lenganPanjang.push(pipa(bahu.clone().addScaledVector(arah,H*.04),siku.clone().addScaledVector(arah,H*.006),H*.035,H*.027,'lengan_'+k),pipa(siku,pergelangan,H*.027,H*.02,'siku_'+k));
  const sendi=new T.Mesh(new T.SphereGeometry(H*.027,14,10),bahanKain);sendi.position.copy(siku);lenganPanjang.push(tempel(sendi,'siku_'+k))}
const pinggang=bone.paha_L.getWorldPosition(V3()),lutut=bone.lutut_L.getWorldPosition(V3());
const rok=new T.Mesh(new T.LatheGeometry([[.088,0],[.094,.1],[.1,.2],[.098,.25],[.085,.29]].map(([r,y])=>new T.Vector2(r*H,y*H)),36),bahanRok);rok.position.set(0,H*.07,pinggang.z);rok.scale.set(1.1,(pinggang.y+H*.04-H*.07)/(H*.29),.85);tempel(rok,'pinggul');
const tali=new T.Mesh(new T.TorusGeometry(H*.098,H*.006,8,48),bahanTas);tali.position.set(0,H*.47,pinggang.z);tali.scale.set(1,1.32,.82);tali.rotation.z=.62;tempel(tali,'dada');
const tas=new T.Mesh(new RoundedBoxGeometry(H*.085,H*.065,H*.035,3,H*.012),bahanTas);tas.position.set(H*.1,H*.38,H*.075);tas.rotation.y=.35;tempel(tas,'badan');
{const g=new T.Group(),b=(r,w,x,y,z)=>{const m=new T.Mesh(new T.SphereGeometry(r,12,8),new T.MeshStandardMaterial({color:w,roughness:.6}));m.position.set(x,y,z);g.add(m)};
  for(const [x,y,z] of [[-.09,.79,.02],[.02,.815,.03],[.1,.785,.01]]){for(let j=0;j<5;j++)b(H*.014,'#fff6e0',x+sin(j*1.257)*H*.016,y*H/1+Math.cos(j*1.257)*H*.016,z);b(H*.009,'#f0b429',x,y*H,z+H*.012)}
  const kepala=new T.Box3();for(const o of meshes)if(o.material.name==='Rambut')kepala.union(new T.Box3().setFromObject(o,true));
  const w=new T.Group();w.add(g);g.children.forEach(m=>{m.position.x=m.position.x*1;m.position.y+=kepala.max.y-H*.86;m.position.z=kepala.max.z-H*.07});scene.add(w);w.updateMatrixWorld(true);bone.kepala.attach(w);pasangan.kembang=w}
const rokAsal={y:rok.position.y,sy:rok.scale.y,sx:rok.scale.x,sz:rok.scale.z};
const kotakKepala=new T.Box3();for(const o of meshes)if(o.material.name==='Rambut')kotakKepala.union(new T.Box3().setFromObject(o,true));
const kotakWajah=new T.Box3();for(const o of meshes)if(o.material.name==='Wajah')kotakWajah.union(new T.Box3().setFromObject(o,true));
const ukWajah=kotakWajah.getSize(V3()),jari=max(ukWajah.x,ukWajah.y)*.62,pusatKepala=kotakWajah.getCenter(V3());pusatKepala.y+=ukWajah.y*.1;pusatKepala.z=(kotakKepala.min.z+kotakKepala.max.z)/2;
const bahanTudung=new T.MeshStandardMaterial({color:'#ffd21f',roughness:.4,side:T.DoubleSide});
const tudung=new T.Mesh(new T.SphereGeometry(jari,32,20,PI/2+1.1,PI*2-2.2,0,PI*.72),bahanTudung);tudung.position.copy(pusatKepala);tempel(tudung,'kepala');
const helm=new T.Group();helm.position.copy(pusatKepala);
{const kaca=new T.Mesh(new T.SphereGeometry(jari*1.12,32,24),new T.MeshStandardMaterial({color:'#bfe6ff',transparent:true,opacity:.24,roughness:.05,metalness:.3,depthWrite:false}));helm.add(kaca);
  const kilap=new T.Mesh(new T.TorusGeometry(jari*.78,jari*.035,8,24,.6),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7}));kilap.rotation.z=1.9;kilap.position.z=jari*.55;helm.add(kilap);
  const cincin=new T.Mesh(new T.TorusGeometry(jari*.5,jari*.085,12,40),new T.MeshStandardMaterial({color:'#dfe4ec',roughness:.3,metalness:.5}));cincin.rotation.x=PI/2;cincin.position.y=-jari*1.02;helm.add(cincin)}
{const tepi=new T.Mesh(new T.TorusGeometry(jari*1.12,jari*.022,8,64),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.75}));helm.add(tepi)}
tempel(helm,'kepala');
const bahanIkat=new T.MeshStandardMaterial({color:'#e8688f',roughness:.8});
const ikat=new T.Mesh(new T.TorusGeometry(H*.098,H*.013,10,48),bahanIkat);ikat.rotation.x=PI/2;ikat.scale.y=.84;ikat.position.set(0,pinggang.y+H*.045,pinggang.z);tempel(ikat,'pinggul');
const stetos=new T.Group();{const hitam=new T.MeshStandardMaterial({color:'#2b3640',roughness:.4}),kr=new T.MeshStandardMaterial({color:'#c9d3da',roughness:.2,metalness:.8});
  const jalur=new T.CatmullRomCurve3([[-.045,.64,.055],[-.05,.57,.095],[0,.52,.105],[.045,.55,.095],[.048,.64,.055]].map(([x,y,z])=>new T.Vector3(x*H,y*H,z*H)));
  stetos.add(new T.Mesh(new T.TubeGeometry(jalur,32,H*.0065,8),hitam));
  const bulat_=new T.Mesh(new T.CylinderGeometry(H*.022,H*.022,H*.012,20),kr);bulat_.rotation.x=PI/2;bulat_.position.set(0,H*.505,H*.11);stetos.add(bulat_)}
tempel(stetos,'dada');
const ransel=new T.Mesh(new RoundedBoxGeometry(H*.29,H*.22,H*.09,3,H*.03),new T.MeshStandardMaterial({color:'#b9c2cf',roughness:.5,metalness:.3}));ransel.position.set(0,H*.5,-H*.11);tempel(ransel,'dada');
/* gaun: rok yang ikut tulang pinggul dan kaki, lengan balon, sayap, mutiara, dan hiasan kepala */
const bahanRokGaun=new T.MeshStandardMaterial({color:'#fff',roughness:.6,side:T.DoubleSide}),bahanLapis=new T.MeshStandardMaterial({color:'#fff',roughness:.45,side:T.DoubleSide,transparent:true,opacity:.85}),
  bahanRenda=new T.MeshStandardMaterial({color:'#fff',roughness:.7}),bahanEmas=new T.MeshStandardMaterial({color:'#f6c445',roughness:.25,metalness:.55,emissive:'#5a4310'}),bahanPermata=new T.MeshStandardMaterial({color:'#ff4f8b',roughness:.15,metalness:.3,emissive:'#3a0c1c'}),
  bahanPita=new T.MeshStandardMaterial({color:'#e8487f',roughness:.6}),bahanSayap=new T.MeshStandardMaterial({color:'#bff4ff',transparent:true,opacity:.6,side:T.DoubleSide,emissive:'#3a6a7a',depthWrite:false});
const rokGaunSemua={panjang:[],pendek:[],tutu:[]},gaunBalon=[],gaunMutiara=new T.Group(),sayap=new T.Group(),hiasan={tiara:new T.Group(),bunga:new T.Group(),pita:new T.Group(),pelangi:new T.Group()};
let gaunPinggang=null,gayaKe=0;
{const atasRok=pinggang.y+H*.1,halus_=x=>{const k=max(0,min(1,x));return k*k*(3-2*k)};
  /* lebar pinggang diukur dari bajunya, supaya rok menutup ujung kaus */
  let rx=H*.09,rz=H*.08;{const v=V3();for(const o of meshes){if(o.material.name!=='Kaus')continue;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld);if(abs(v.y-atasRok)<H*.035&&abs(v.x)<H*.17){rx=max(rx,abs(v.x));rz=max(rz,abs(v.z-pinggang.z))}}}}
  rx=min(rx,H*.135)+H*.006;rz=min(rz,H*.12)+H*.008;
  const tulangRok=['pinggul','paha_L','paha_R','lutut_L','lutut_R'].map(n=>bone[n]);tokoh.updateMatrixWorld(true);const skRok=new T.Skeleton(tulangRok);
  function rokGaun(kel,bahan,{atas=atasRok,bawah,lebar,gelombang,renda,pangkat=.75}){const N=72,M=16,pos=[],uv=[],si=[],sw=[],idx=[],tepi=[],tinggi_=atas-bawah;
    for(let j=0;j<=M;j++){const t=j/M;for(let i=0;i<=N;i++){const a=i/N*PI*2,lipit=1+gelombang*t*sin(a*14),k=Math.pow(t,pangkat),
        x=sin(a)*(rx+lebar*H*k)*lipit,z=pinggang.z+Math.cos(a)*(rz+lebar*H*k*.92)*lipit,y=atas-tinggi_*t+(j===M?H*.012*abs(sin(a*9)):0);
        pos.push(x,y,z);uv.push(i/N*3,t*tinggi_/H*3.4);
        const turun=max(0,min(1,(atasRok-y)/(atasRok-H*.075))),kaki=.82*halus_((turun-.1)/.6),kanan=halus_((x+H*.05)/(H*.1)),bw=halus_((turun-.55)/.45)*.45,
          w4=[kaki*(1-kanan)*(1-bw),kaki*kanan*(1-bw),kaki*(1-kanan)*bw,kaki*kanan*bw],i4=[1,2,3,4];
        /* bobot pinggul menggantikan bagian terkecil */
        let kecil=0;for(let c=1;c<4;c++)if(w4[c]<w4[kecil])kecil=c;const buang=w4[kecil];i4[kecil]=0;w4[kecil]=1-kaki+buang;si.push(...i4);sw.push(...w4);
        if(j===M&&i<N)tepi.push([x,y,z,i4,w4])}}
    for(let j=0;j<M;j++)for(let i=0;i<N;i++){const q=j*(N+1)+i;idx.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}
    const jadi=(geo,bhn)=>{const o=new T.SkinnedMesh(geo,bhn);o.frustumCulled=false;o.castShadow=true;scene.add(o);o.updateMatrixWorld(true);o.bind(skRok,new T.Matrix4());tokoh.attach(o);o.visible=false;rokGaunSemua[kel].push(o)};
    const buat=(P,I,W,X,U)=>{const g_=new T.BufferGeometry();g_.setAttribute('position',new T.Float32BufferAttribute(P,3));if(U)g_.setAttribute('uv',new T.Float32BufferAttribute(U,2));g_.setAttribute('skinIndex',new T.Uint16BufferAttribute(I,4));g_.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4));g_.setIndex(X);g_.computeVertexNormals();return g_};
    jadi(buat(pos,si,sw,idx,uv),bahan);
    if(renda){const bulat_=new T.SphereGeometry(H*.0055,6,5),P=[],I=[],W=[],X=[];for(const [x,y,z,i4,w4] of tepi){const g_=bulat_.clone().translate(x,y,z),p_=g_.attributes.position,mulai_=P.length/3;for(let v=0;v<p_.count;v++){P.push(p_.getX(v),p_.getY(v),p_.getZ(v));I.push(...i4);W.push(...w4)}for(const v of g_.index.array)X.push(v+mulai_)}
      jadi(buat(P,I,W,X),bahanRenda)}}
  rokGaun('panjang',bahanRokGaun,{bawah:H*.075,lebar:.115,gelombang:.07,renda:1});rokGaun('panjang',bahanLapis,{bawah:H*.24,lebar:.115,gelombang:.1,renda:1,pangkat:.6});
  rokGaun('pendek',bahanRokGaun,{bawah:H*.2,lebar:.1,gelombang:.08,renda:1});rokGaun('pendek',bahanLapis,{bawah:H*.29,lebar:.09,gelombang:.11,pangkat:.6});
  rokGaun('tutu',bahanLapis,{bawah:H*.31,lebar:.14,gelombang:.12,pangkat:.4});rokGaun('tutu',bahanLapis,{atas:atasRok-H*.012,bawah:H*.27,lebar:.125,gelombang:.15,pangkat:.4});rokGaun('tutu',bahanRokGaun,{bawah:H*.335,lebar:.095,gelombang:.13,pangkat:.45,renda:1});
  for(const k of ['L','R']){const bahu=bone['lengan_'+k].getWorldPosition(V3()),arah=bone['siku_'+k].getWorldPosition(V3()).sub(bahu).normalize();
    const b_=new T.Mesh(new T.SphereGeometry(H*.046,20,14),bahanRokGaun);b_.position.copy(bahu).addScaledVector(arah,H*.028);b_.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),arah);b_.scale.set(1,1.05,1);gaunBalon.push(tempel(b_,'lengan_'+k));
    const r_=new T.Mesh(new T.TorusGeometry(H*.033,H*.007,8,28),bahanRenda);r_.position.copy(bahu).addScaledVector(arah,H*.07);r_.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),arah);gaunBalon.push(tempel(r_,'lengan_'+k))}
  /* ikat pinggang dan pita */
  const pg=new T.Group(),sabuk_=new T.Mesh(new T.TorusGeometry(1,.07,8,56),bahanPita);sabuk_.rotation.x=PI/2;sabuk_.scale.set(rx,rz,H*.12);pg.add(sabuk_);
  const simpul=(induk,z,besar)=>{for(const q of [-1,1]){const s_=new T.Mesh(new T.SphereGeometry(H*.028*besar,16,10),bahanPita);s_.scale.set(1.25,.7,.45);s_.position.set(q*H*.032*besar,0,z);s_.rotation.z=q*.35;induk.add(s_);
      const e_=new T.Mesh(new T.ConeGeometry(H*.016*besar,H*.07*besar,10),bahanPita);e_.position.set(q*H*.022*besar,-H*.038*besar,z);e_.rotation.z=q*.3+PI;e_.scale.z=.35;induk.add(e_)}
    const t_=new T.Mesh(new T.SphereGeometry(H*.015*besar,12,10),bahanPermata);t_.position.z=z+H*.008;induk.add(t_)};
  simpul(pg,rz+H*.012,1);pg.position.set(0,atasRok,pinggang.z);gaunPinggang=tempel(pg,'pinggul');
  for(let i=0;i<17;i++){const u=i/16*2-1,m_=new T.Mesh(new T.SphereGeometry(H*.0085,10,8),bahanRenda);m_.position.set(u*H*.062,H*(.625-.045*(1-u*u)),H*(.052+.045*(1-u*u)));gaunMutiara.add(m_)}
  scene.add(gaunMutiara);gaunMutiara.updateMatrixWorld(true);bone.dada.attach(gaunMutiara);
  /* sayap peri */
  for(const q of [-1,1]){const satu=new T.Group(),daun=(w,h,a,y)=>{const bentuk=new T.Shape();bentuk.moveTo(0,0);bentuk.bezierCurveTo(w*.2,h*.9,w*1.15,h*.8,w,h*.15);bentuk.bezierCurveTo(w*.85,-h*.35,w*.25,-h*.2,0,0);
      const m_=new T.Mesh(new T.ShapeGeometry(bentuk,20),bahanSayap);m_.scale.x=q;m_.rotation.z=q*a;m_.position.y=y;satu.add(m_);
      const tepi_=new T.Line(new T.BufferGeometry().setFromPoints(bentuk.getPoints(30)),new T.LineBasicMaterial({color:'#ffffff'}));tepi_.scale.copy(m_.scale);tepi_.rotation.copy(m_.rotation);tepi_.position.copy(m_.position);satu.add(tepi_)};
    daun(H*.3,H*.22,.25,H*.01);daun(H*.2,H*.13,-.55,-H*.03);satu.position.x=q*H*.02;satu.userData.q=q;sayap.add(satu)}
  sayap.position.set(0,H*.54,pinggang.z-rz-H*.02);scene.add(sayap);sayap.updateMatrixWorld(true);bone.dada.attach(sayap);
  /* hiasan kepala diletakkan di permukaan atas rambut */
  const rambut_=meshes.filter(o=>o.material.name==='Rambut'),sinar=new T.Raycaster(),lebarT=ukWajah.x*.36,zT=kotakKepala.max.z-(kotakKepala.max.z-kotakKepala.min.z)*.26,titik=[];
  for(let i=0;i<9;i++){const u=i/8*2-1,x=u*lebarT,z=zT-u*u*H*.025;sinar.set(new T.Vector3(x,kotakKepala.max.y+H,z),new T.Vector3(0,-1,0));const h_=sinar.intersectObjects(rambut_,false)[0];titik.push(new T.Vector3(x,(h_?h_.point.y:kotakKepala.max.y-H*.04)+H*.004,z))}
  const lengkung=(geser,bhn,tebal)=>new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(titik.map(p=>p.clone().add(new T.Vector3(0,geser,0)))),40,tebal,8),bhn);
  const tr=hiasan.tiara;tr.add(lengkung(0,bahanEmas,H*.006));
  [[2,.022],[3,.036],[4,.056],[5,.036],[6,.022]].forEach(([i,t_])=>{const d=titik[i],c_=new T.Mesh(new T.ConeGeometry(H*.011,H*t_,10),bahanEmas);c_.position.set(d.x,d.y+H*t_/2,d.z);tr.add(c_);
    const p_=new T.Mesh(new T.SphereGeometry(H*(i===4?.01:.0065),12,10),bahanPermata);p_.position.set(d.x,d.y+H*t_+H*.003,d.z);tr.add(p_)});
  {const m_=new T.Mesh(new T.SphereGeometry(H*.013,14,12),bahanPermata);m_.position.copy(titik[4]);m_.position.z+=H*.007;m_.position.y+=H*.008;tr.add(m_)}
  hiasan.bunga.add(lengkung(0,new T.MeshStandardMaterial({color:'#4fae6a',roughness:.8}),H*.007));
  [1,2,3,4,5,6,7].forEach((i,k)=>{const d=titik[i],bhn=new T.MeshStandardMaterial({color:['#ff7fab','#ffffff','#ffd23f','#b197fc'][k%4],roughness:.6}),f_=new T.Group();
    for(let j=0;j<5;j++){const h_=new T.Mesh(new T.SphereGeometry(H*.0125,10,8),bhn);h_.position.set(sin(j*1.257)*H*.015,Math.cos(j*1.257)*H*.015,0);h_.scale.z=.5;f_.add(h_)}
    const t_=new T.Mesh(new T.SphereGeometry(H*.009,10,8),new T.MeshStandardMaterial({color:'#f08c2e'}));t_.position.z=H*.006;f_.add(t_);f_.position.set(d.x,d.y+H*.012,d.z+H*.006);f_.rotation.x=-.5;hiasan.bunga.add(f_)});
  ['#ff6b6b','#ffd43b','#4dabf7'].forEach((f,i)=>hiasan.pelangi.add(lengkung(H*(.022-i*.011),new T.MeshStandardMaterial({color:f,roughness:.5}),H*.0065)));
  {const s_=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,r=H*(i%2?.014:.033);s_[i?'lineTo':'moveTo'](Math.cos(a)*r,sin(a)*r)}
    const b_=new T.Mesh(new T.ExtrudeGeometry(s_,{depth:H*.008,bevelEnabled:false}),bahanEmas);b_.position.copy(titik[6]);b_.position.y+=H*.035;hiasan.pelangi.add(b_)}
  {const b_=new T.Group();simpul(b_,0,1.5);b_.position.copy(titik[6]);b_.position.y+=H*.022;b_.rotation.z=-.35;hiasan.pita.add(lengkung(0,bahanPita,H*.006),b_)}
  for(const g_ of Object.values(hiasan)){g_.visible=false;scene.add(g_);g_.updateMatrixWorld(true);bone.kepala.attach(g_)}
  gaunPinggang.visible=gaunMutiara.visible=sayap.visible=false;for(const o of gaunBalon)o.visible=false}
function pasangGaun(b){const g=b.gaun;
  for(const [n,l] of Object.entries(rokGaunSemua))for(const o of l)o.visible=!!g&&g.rok===n;
  for(const o of gaunBalon)o.visible=!!g&&!!g.balon;gaunPinggang.visible=!!g;gaunMutiara.visible=!!g&&!!g.mutiara;sayap.visible=!!g&&!!g.sayap;
  if(!g)return;
  bahanRokGaun.map=mats.Kaus.map;bahanRokGaun.needsUpdate=true;bahanLapis.color.set(g.lapis);bahanLapis.map=g.motif==='pelangi'?mats.Kaus.map:null;bahanLapis.needsUpdate=true;bahanPita.color.set(g.pita);
  bahanEmas.color.set(g.tiara||'#f6c445');bahanPermata.color.set(g.permata||'#ffffff');bahanPermata.emissive.copy(bahanPermata.color).multiplyScalar(.2);if(g.sayap)bahanSayap.color.set(g.sayap)}
/* sayap mengepak pelan */
function gerakGaun(t){const g_=ekorGoyang;for(const e_ of g_)if(e_.visible){e_.userData.q=e_.userData.q||e_.quaternion.clone();e_.quaternion.copy(e_.userData.q).premultiply(Q.setFromEuler(E.set(0,sin(t*3)*.16,0)))}if(sayap.visible)for(const s_ of sayap.children)s_.rotation.y=s_.userData.q*(.35+sin(t*5)*.22)}
/* setiap ganti baju Rayya berputar lalu berpose: kostum punya gaya dan suara sendiri, baju lain bergantian */
let gayaKhas=null;
function bergaya(b){gayaKe=(gayaKe+1)%3;gayaKhas=b.gaya||['hormat_putri','pipi','lambai'][gayaKe];mulai('gaya',b.gaya?4.2:3.6);const d=1.2;
  if(b.gaya==='lompat'){for(let i=0;i<4;i++)nada(300,760,.16,d+i*.42,'sine',.22)}
  else if(b.gaya==='aum'){getar_(150,90,420,.7,d,.55);getar_(190,110,520,.5,d+.8,.5)}
  else if(b.gaya==='terbang'){for(let i=0;i<22;i++)nada(190,240,.07,d+i*.09,'sawtooth',.07)}
  else if(b.id==='polisi'){for(const [a,p_] of [[0,.22],[.3,.55]])nada(2100,2300,p_,d+a,'square',.09)}
  else if(b.id==='pemadam'){for(let i=0;i<4;i++)nada(i%2?620:900,i%2?900:620,.42,d+i*.42,'triangle',.2)}
  else if(b.gaya==='cakar'){getar_(420,620,900,.25,d,.4);getar_(520,380,900,.3,d+.35,.4)}
  else anime('terima')}
/* kostum binatang dan profesi: bagian 3D yang menempel di badan (kostumBadan) dan di kepala (kostumKepala) */
const kostumBadan={},kostumKepala={},ekorGoyang=[];
{const {TX,TZ,RX,RZ,PUNCAK,garisDahi}=ukKepala,bhn=(w,o={})=>new T.MeshStandardMaterial({color:w,roughness:.6,...o});
  const M=(geo,w,x=0,y=0,z=0,o)=>{const m=new T.Mesh(geo,typeof w==='string'?bhn(w,o):w);m.position.set(x,y,z);m.castShadow=true;return m};
  const bola=(r,w,x,y,z,sx=1,sy=1,sz=1)=>{const m=M(new T.SphereGeometry(r,20,14),w,x,y,z);m.scale.set(sx,sy,sz);return m};
  const pasang_=(wadah,id,tulang,...isi)=>{const g=new T.Group();g.add(...isi);scene.add(g);g.updateMatrixWorld(true);bone[tulang].attach(g);g.visible=false;(wadah[id]||(wadah[id]=new T.Group()));return g};
  /* kedalaman dada dan punggung diukur dari bajunya */
  let depan=H*.09,belakang=-H*.08;{const v=V3();let a_=-1e9,b_=1e9;for(const o of meshes){if(o.material.name!=='Kaus')continue;const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++){o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld);if(abs(v.y-H*.49)<H*.04&&abs(v.x)<H*.05){a_=max(a_,v.z);b_=min(b_,v.z)}}}if(a_>-1e8){depan=a_;belakang=b_}}
  const rambut_=meshes.filter(o=>o.material.name==='Rambut'),sinar=new T.Raycaster();
  const atas_=(x,z)=>{sinar.set(new T.Vector3(x,H*2,z),new T.Vector3(0,-1,0));const h_=sinar.intersectObjects(rambut_,false)[0];return h_?h_.point.y:PUNCAK-H*.04};
  const badan=(id,tulang,...isi)=>{(kostumBadan[id]||(kostumBadan[id]=[])).push(pasang_({},id,tulang,...isi))};
  const kepala_=(id,...isi)=>{const g=new T.Group();g.add(...isi);scene.add(g);g.updateMatrixWorld(true);bone.kepala.attach(g);g.visible=false;kostumKepala[id]=g};
  const perut=(id,w)=>badan(id,'perut',bola(H*.075,w,0,H*.475,depan-H*.004,1,1.3,.2));
  const sarung=(id,w)=>{for(const k of ['L','R']){const tg=bone['tangan_'+k],p_=tg.getWorldPosition(V3()),a=(tg.userData.arah||new T.Vector3(0,-1,0)).clone();const q_=tg.getWorldQuaternion(new T.Quaternion()),arah=p_.clone().sub(bone['siku_'+k].getWorldPosition(V3())).normalize();
      badan(id,'tangan_'+k,bola(H*.036,w,p_.x+arah.x*H*.03,p_.y+arah.y*H*.03,p_.z+arah.z*H*.03,1,1.15,1))}};
  const telinga=(id,x,buat)=>{const isi=[];for(const q of [-1,1]){const g=buat(q);g.position.set(TX+q*x,atas_(TX+q*x,TZ)-H*.006,TZ);isi.push(g)}
    const busur=[];for(let i=0;i<9;i++){const u=i/8*2-1,px=TX+u*x*1.25;busur.push(new T.Vector3(px,atas_(px,TZ)+H*.004,TZ))}
    isi.push(M(new T.TubeGeometry(new T.CatmullRomCurve3(busur),30,H*.007,8),'#8a5a6a'));return isi};
  const ekor=(id,titik,r0,r1,w,duri)=>{const g=new T.Group(),k=new T.CatmullRomCurve3(titik),o0=titik[0];for(let i=0;i<=14;i++){const t=i/14,p_=k.getPoint(t).sub(o0),r=r0+(r1-r0)*t;g.add(bola(r,w,p_.x,p_.y,p_.z));
      if(duri&&i%3===1){const c=M(new T.ConeGeometry(r*.45,r*.9,8),duri,p_.x,p_.y+r*1.05,p_.z);g.add(c)}}
    g.position.copy(o0);scene.add(g);g.updateMatrixWorld(true);bone.pinggul.attach(g);g.visible=false;(kostumBadan[id]||(kostumBadan[id]=[])).push(g);ekorGoyang.push(g)};
  const V=(x,y,z)=>new T.Vector3(x,y,z),yE=pinggang.y+H*.02,zE=belakang-H*.01;

  /* kelinci */
  kepala_('kelinci',...telinga('kelinci',RX*.45,q=>{const g=new T.Group(),a=M(new T.CapsuleGeometry(H*.032,H*.13,6,16),'#fbf4f6',0,H*.095,0),b=M(new T.CapsuleGeometry(H*.016,H*.1,6,12),'#ff9ec4',0,H*.095,H*.026);a.scale.z=.55;b.scale.z=.4;g.add(a,b);g.rotation.z=-q*.2;return g}));
  perut('kelinci','#ffd9e6');sarung('kelinci','#fbf4f6');badan('kelinci','pinggul',bola(H*.05,'#ffffff',0,yE,zE-H*.02));
  /* panda */
  kepala_('panda',...telinga('panda',RX*.68,()=>{const g=new T.Group();g.add(bola(H*.052,'#2a2a30',0,H*.035,0,1,1,.6),bola(H*.025,'#6b6b75',0,H*.033,H*.025,1,1,.45));return g}));
  sarung('panda','#2a2a30');badan('panda','pinggul',bola(H*.038,'#2a2a30',0,yE,zE-H*.015));
  /* dino: duri di kepala dan punggung, ekor panjang */
  {const isi=[];for(let i=0;i<6;i++){const u=i/5,z=TZ+RZ*(.55-u*1.35),y=atas_(TX,z),c=M(new T.ConeGeometry(H*.028,H*.06*(1-abs(u-.4)*.6),10),'#ffb53a',TX,y+H*.022,z);c.rotation.x=-u*.9;c.scale.x=.5;isi.push(c)}
    for(const q of [-1,1]){const x=TX+q*RX*.4,z=TZ+RZ*.45,y=atas_(x,z);isi.push(bola(H*.032,'#62c46b',x,y+H*.018,z),bola(H*.02,'#ffffff',x,y+H*.022,z+H*.022),bola(H*.01,'#22262b',x,y+H*.022,z+H*.041))}kepala_('dino',...isi)}
  perut('dino','#fff0a8');sarung('dino','#62c46b');
  for(let i=0;i<3;i++){const c=M(new T.ConeGeometry(H*.028,H*.055,10),'#ffb53a',0,H*(.57-i*.065),belakang-H*.022);c.rotation.x=-PI/2;c.scale.x=.5;badan('dino','dada',c)}
  ekor('dino',[V(0,yE,zE),V(0,H*.2,zE-H*.14),V(H*.08,H*.075,zE-H*.2),V(H*.22,H*.055,zE-H*.14)],H*.062,H*.012,'#62c46b','#ffb53a');
  /* lebah: antena, sayap, ekor bergaris */
  kepala_('lebah',...telinga('lebah',RX*.4,q=>{const g=new T.Group(),t=M(new T.CylinderGeometry(H*.005,H*.005,H*.11,8),'#2a2a30',q*H*.012,H*.055,0);t.rotation.z=-q*.22;g.add(t,bola(H*.026,'#ffd21f',q*H*.026,H*.115,0));return g}));
  badan('lebah','pinggul',bola(H*.072,'#ffd21f',0,yE-H*.02,zE-H*.05,1,1,1.15),(()=>{const c=M(new T.TorusGeometry(H*.066,H*.014,8,32),'#2a2a30',0,yE-H*.02,zE-H*.06);return c})(),(()=>{const c=M(new T.ConeGeometry(H*.022,H*.05,12),'#2a2a30',0,yE-H*.02,zE-H*.155);c.rotation.x=-PI/2;return c})());
  /* topi seragam: dudukannya di garis dahi */
  const tinggiT=PUNCAK-garisDahi,kubah_=(w,besar,tg,y)=>{const m=M(new T.SphereGeometry(1,32,16,0,PI*2,0,PI/2),w,TX,y,TZ);m.scale.set(RX*besar,tg,RZ*besar);return m};
  const lencana_=(x,y,z,r)=>{const s_=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=r*(i%2?.5:1);s_[i?'lineTo':'moveTo'](Math.cos(a)*q,sin(a)*q)}return M(new T.ExtrudeGeometry(s_,{depth:H*.008,bevelEnabled:false}),'#f6c445',x,y,z,{metalness:.5,roughness:.3})};
  const lidah=(w,y,besar)=>{const m=M(new T.CylinderGeometry(RX*.82*besar,RX*.82*besar,H*.012,32,1,false,-PI/2,PI),w,TX,y,TZ+RZ*.82);m.scale.z=.6;m.rotation.x=.16;return m};
  const sabuk_=(id,w)=>{const rx=H*.128;const m=M(new T.TorusGeometry(1,.09,8,48),w,0,pinggang.y+H*.075,pinggang.z);m.rotation.x=PI/2;m.scale.set(rx,(depan-belakang)/2+H*.012,H*.13);badan(id,'pinggul',m,M(new T.BoxGeometry(H*.05,H*.035,H*.015),'#f6c445',0,pinggang.y+H*.075,pinggang.z+(depan-belakang)/2+H*.028))};
  { const y=garisDahi+H*.012,atas=M(new T.CylinderGeometry(1.16,1,1,32),'#1f2f55',TX,y+tinggiT*.55,TZ);atas.scale.set(RX*1.02,tinggiT*1.0,RZ*1.02);
    const pita_=M(new T.CylinderGeometry(1.02,1.02,1,32,1,true),'#f6c445',TX,y+tinggiT*.14,TZ);pita_.scale.set(RX*1.03,H*.022,RZ*1.03);
    kepala_('polisi',atas,pita_,lidah('#14161c',y,1),lencana_(TX,y+tinggiT*.6,TZ+RZ*1.1,H*.036))}
  badan('polisi','dada',lencana_(H*.058,H*.565,depan+H*.004,H*.03),M(new T.TorusGeometry(H*.052,H*.004,8,32,PI),'#ffffff',0,H*.62,depan-H*.012));
  badan('polisi','dada',bola(H*.018,'#c9d3da',0,H*.555,depan+H*.012));sabuk_('polisi','#14161c');
  { const y=garisDahi+H*.008;kepala_('pemadam',kubah_('#e23b32',1.14,tinggiT+H*.045,y),(()=>{const m=M(new T.TorusGeometry(1,.075,10,48),'#c92f28',TX,y,TZ);m.rotation.x=PI/2;m.scale.set(RX*1.18,RZ*1.18,H*.2);return m})(),
      lidah('#c92f28',y,1.15),(()=>{const m=M(new T.TorusGeometry(1,.055,8,32,PI),'#ffd21f',TX,y,TZ);m.rotation.y=PI/2;m.scale.set(RZ*1.16,tinggiT+H*.052,H*.2);return m})(),lencana_(TX,y+tinggiT*.55,TZ+RZ*1.12,H*.042))}
  sabuk_('pemadam','#2a2a30');badan('pemadam','dada',lencana_(H*.055,H*.565,depan+H*.004,H*.024));
  { const y=garisDahi+H*.004,pipa_=M(new T.CylinderGeometry(1,.96,1,32),'#ffffff',TX,y+H*.04,TZ);pipa_.scale.set(RX*1.08,H*.09,RZ*1.08);const isi=[pipa_];
    for(let i=0;i<7;i++){const a=i/7*PI*2;isi.push(bola(RX*.52,'#ffffff',TX+sin(a)*RX*.68,y+H*.125,TZ+Math.cos(a)*RZ*.68,1,.85,RZ/RX))}isi.push(bola(RX*.65,'#ffffff',TX,y+H*.15,TZ,1,.8,RZ/RX));kepala_('koki',...isi)}
  {const sy=M(new T.ConeGeometry(H*.05,H*.075,3),'#e23b32',0,H*.6,depan+H*.002);sy.rotation.set(PI,PI,0);sy.scale.z=.3;badan('koki','dada',sy)}
  badan('koki','perut',M(new RoundedBoxGeometry(H*.13,H*.14,H*.012,4,H*.05),'#ff8fab',0,H*.4,depan+H*.012),M(new RoundedBoxGeometry(H*.065,H*.04,H*.008,2,H*.01),'#ffffff',0,H*.385,depan+H*.024))}
function pasangKostum(b){for(const [id,l] of Object.entries(kostumBadan))for(const g of l)g.visible=b.id===id;
  if(b.id==='lebah'){sayap.visible=true;bahanSayap.color.set('#e9fbff')}}
/* bagian yang menempel di kepala disembunyikan saat mandi dan berbaring */
let rupaKini=null,topiHujan=null;
function hiasKepala(){const b=rupaKini||bajuKini(),lepas=rebah||aksi==='mandi';tudung.visible=false;if(!topiHujan&&pasangan.topi){topiHujan=pasangan.topi.clone();const kuning=new T.MeshStandardMaterial({color:'#ffd21f',roughness:.35}),jingga=new T.MeshStandardMaterial({color:'#f0a81c',roughness:.4});let n=0;topiHujan.traverse(o=>{if(o.isMesh)o.material=n++===1?jingga:kuning});pasangan.topi.parent.add(topiHujan)}if(topiHujan)topiHujan.visible=!!b.tudung&&!lepas;helm.visible=!!b.helm&&!lepas;for(const [n,o] of Object.entries(hiasan))o.visible=!!b.gaun&&b.gaun.kepala===n&&!lepas&&!S.pakai.some(x=>TUTUPCEPOL.includes(x));{const tutup_=!lepas&&!S.pakai.some(x=>TUTUPCEPOL.includes(x));for(const [id,o] of Object.entries(kostumKepala))o.visible=b.id===id&&tutup_}
  return !!b.tudung||!!b.helm||!!b.gaun||!!b.topi}
function rupa(b){rupaKini=b;const asli_=b.id==='kaus';
  for(const [n,w] of [['Kaus',b.lg],['Celana',b.cl],['Sepatu',b.sp]]){const m=mats[n];if(!m)continue;if(asli_){m.map=asal[n].map;m.color.copy(asal[n].c)}else if(n==='Kaus'){m.map=kain(b);m.color.set('#fff')}else{m.map=null;m.color.set(w)}m.needsUpdate=true}
  bahanKain.map=asli_?null:mats.Kaus.map;bahanKain.color.set('#fff');bahanKain.needsUpdate=true;
  if(b.lengan){bahanKain.map=null;bahanKain.color.set(b.lengan)}
  for(const m of lenganPanjang)m.visible=!!b.panjang;rok.visible=!!b.rok;if(b.cl)bahanRok.color.set(b.cl);tali.visible=tas.visible=!!b.tas;if(b.tas)bahanTas.color.set(b.tas);
  /* mantel pendek selutut; kain kebaya sampai mata kaki */
  if(b.mantel){const bawah=H*.2,atas_=rokAsal.y+rokAsal.sy*H*.29;rok.position.y=bawah;rok.scale.set(rokAsal.sx*1.42,(atas_-bawah)/(H*.29),rokAsal.sz*1.5)}
  else{rok.position.y=rokAsal.y;rok.scale.set(rokAsal.sx,rokAsal.sy,rokAsal.sz)}
  ikat.visible=!!b.ikat;if(b.ikat)bahanIkat.color.set(b.ikat);stetos.visible=!!b.stetos;ransel.visible=!!b.ransel;if(b.tudung)bahanTudung.color.set(b.tudung);pasangGaun(b);pasangKostum(b);hiasKepala();pasangAks()}
function pakai(id){clearTimeout(tJubah);S.bajuId=id;rupa(bajuKini())}
let tJubah=0;
const rupaSementara=id=>rupa(BAJU.find(x=>x.id===id));
function beliBaju(id){if(!bangun())return;audio();const b=BAJU.find(x=>x.id===id);
  pakai(id);hud();bergaya(b);say(b.kata||b.n+' ini bagus tidak?',b.kata?3200:undefined);hambur(['✨','💖','⭐'],14,'badan',.1);isi()}
/* lemari: gambar besar, sekali ketuk langsung dipakai */
function bukaLemari(){if(main||!bangun())return;audio();
  const tbl=(id,gambar,nama,aktif)=>`<button data-baju="${id}" aria-pressed="${aktif}">${gambar}<span>${nama}</span></button>`;
  const baju_=ids=>ids.map(id=>tbl(id,`<img src="ikon/baju_${id}.png" alt="">`,BAJU.find(b=>b.id===id).n,S.bajuId===id)).join(''),kel=(judul,isi_)=>`<h3>${judul}</h3><div class="lemari">${isi_}</div>`;
  lembar(`<h2>Lemari Rayya</h2>${kel('🐾 Binatang',baju_(['kelinci','panda','dino','lebah']))}${kel('🚒 Cita-cita',baju_(['polisi','pemadam','koki','dokter','astronot']))}${kel('👑 Gaun',baju_(['mawar','laut','bintang','peri','balet','pelangi','kebun']))}${kel('👕 Sehari-hari',baju_(['kaus','kebaya','batik','piyama','hujan']))}${kel('🎀 Aksesori',AKSESORI.filter(a=>['topi','kacamata','mahkota'].includes(a[0])).map(([id,ikon,n])=>tbl('aks:'+id,`<b>${ikon}</b>`,n,S.pakai.includes(id))).join(''))}<button class="besar" data-x>Tutup</button>`);
  const isiL=$('isiLembar');isiL.querySelector('[data-x]').onclick=()=>{$('lembar').hidden=true};
  for(const x of isiL.querySelectorAll('[data-baju]'))x.onclick=()=>{$('lembar').hidden=true;const id=x.dataset.baju;if(id.startsWith('aks:'))beliAks(id.slice(4));else beliBaju(id)}}
pakai(S.bajuId);
$('suara').onclick=()=>{S.suara=!S.suara;audio();hud();tombolSuara()};
function tombolSuara(){$('suara').innerHTML='<img src="ikon/suara.png" alt="">';$('suara').style.opacity=S.suara?1:.4}
isi();ukur();new ResizeObserver(ukur).observe(stage);

/* jari santai: ujung jari ditekuk sedikit dan ibu jari dirapatkan, supaya tidak kaku terbuka */
{tokoh.updateMatrixWorld(true);const kulit=meshes.find(o=>o.material.name==='Kulit'),g_=kulit.geometry,pos=g_.attributes.position,nor=g_.attributes.normal,si=g_.attributes.skinIndex,sw=g_.attributes.skinWeight,sk=kulit.skeleton;
  const genggam=new Float32Array(pos.count*3);
  for(const k of ['L','R']){const tg=bone['tangan_'+k],j=sk.bones.indexOf(tg),asal_=new T.Vector3().setFromMatrixPosition(sk.boneInverses[j].clone().invert()),arah=tg.userData.arah,v=new T.Vector3(),d=new T.Vector3();
    const milik=[];for(let i=0;i<pos.count;i++){let w=0;for(let c=0;c<4;c++)if(si.getComponent(i,c)===j)w+=sw.getComponent(i,c);if(w<.5)continue;milik.push([i,new T.Vector3().fromBufferAttribute(pos,i)])}
    if(!milik.length)continue;
    /* sumbu lebar telapak: arah sebaran terbesar yang tegak lurus panjang tangan */
    const tengah=milik.reduce((a,m)=>a.add(m[1]),new T.Vector3()).divideScalar(milik.length);let lebar=new T.Vector3(0,0,1);
    for(let n=0;n<12;n++){const h=new T.Vector3();for(const [,p] of milik){d.copy(p).sub(tengah);d.addScaledVector(arah,-d.dot(arah));h.addScaledVector(d,d.dot(lebar))}if(h.lengthSq()<1e-12)break;lebar=h.normalize()}
    const telapakN=new T.Vector3().crossVectors(arah,lebar).normalize();if(telapakN.x*(k==='L'?1:-1)<0)telapakN.negate();
    const poros_=new T.Vector3().crossVectors(arah,telapakN).normalize(),panjang=milik.reduce((a,m)=>max(a,d.copy(m[1]).sub(asal_).dot(arah)),0),buku=panjang*.48,q_=new T.Quaternion(),pangkal=new T.Vector3();
    for(const [i,p] of milik){const t=d.copy(p).sub(asal_).dot(arah);if(t<=buku)continue;const u=(t-buku)/(panjang-buku),sudut=.75*u;
      pangkal.copy(p).addScaledVector(arah,-(t-buku));q_.setFromAxisAngle(poros_,sudut);v.copy(p).sub(pangkal).applyQuaternion(q_).add(pangkal);pos.setXYZ(i,v.x,v.y,v.z);
      /* tekukan penuh: melingkar makin kuat ke ujung jari */
      const x=v.x,y=v.y,z=v.z;q_.setFromAxisAngle(poros_,sudut+1.25*u);v.copy(p).sub(pangkal).applyQuaternion(q_).add(pangkal);genggam[i*3]=v.x-x;genggam[i*3+1]=v.y-y;genggam[i*3+2]=v.z-z;
      q_.setFromAxisAngle(poros_,sudut);v.fromBufferAttribute(nor,i).applyQuaternion(q_);nor.setXYZ(i,v.x,v.y,v.z)}}
  pos.needsUpdate=true;nor.needsUpdate=true;
  g_.morphAttributes.position=[new T.BufferAttribute(genggam,3)];g_.morphTargetsRelative=true;for(const o of meshes)if(o.geometry===g_){o.updateMorphTargets();o.material.needsUpdate=true}}
const kulitTangan=meshes.find(o=>o.material.name==='Kulit');
/* wajah dan dagu hanya ikut tulang kepala; kalau sebagian ikut leher, dagunya melar saat kepala bergerak */
{tokoh.updateMatrixWorld(true);const v=new T.Vector3(),kunci=()=>Math.round(v.x*1500)+','+Math.round(v.y*1500)+','+Math.round(v.z*1500),titikWajah=new Set();
  for(const nama of ['Wajah','Kulit'])for(const o of meshes){if(o.material.name!==nama)continue;const g_=o.geometry,si=g_.attributes.skinIndex,sw=g_.attributes.skinWeight,k=o.skeleton.bones.indexOf(bone.kepala);
    for(let i=0;i<g_.attributes.position.count;i++){v.fromBufferAttribute(g_.attributes.position,i);let w=0;for(let c=0;c<4;c++)if(si.getComponent(i,c)===k)w+=sw.getComponent(i,c);
      if(nama==='Wajah')titikWajah.add(kunci());else if(!(w>=.6||titikWajah.has(kunci())))continue;
      si.setXYZW(i,k,0,0,0);sw.setXYZW(i,1,0,0,0)}
    si.needsUpdate=sw.needsUpdate=true}}
/* bahu kaus: bobot tulang diratakan dengan titik-titik tetangganya, supaya kain tidak tertarik tajam di ketiak */
{tokoh.updateMatrixWorld(true);const sendi=['L','R'].map(k=>bone['lengan_'+k].getWorldPosition(new T.Vector3()));
  for(const o of meshes){if(o.material.name!=='Kaus')continue;const g_=o.geometry,pos=g_.attributes.position,si=g_.attributes.skinIndex,sw=g_.attributes.skinWeight,idx=g_.index;if(!idx)continue;
    const kunci=new Map(),wakil=new Int32Array(pos.count),v=new T.Vector3();
    for(let i=0;i<pos.count;i++){const k=Math.round(pos.getX(i)*2000)+','+Math.round(pos.getY(i)*2000)+','+Math.round(pos.getZ(i)*2000);if(!kunci.has(k))kunci.set(k,i);wakil[i]=kunci.get(k)}
    const tetangga=new Map(),sambung=(a,b)=>{if(a===b)return;let t=tetangga.get(a);if(!t)tetangga.set(a,t=new Set());t.add(b)};
    for(let i=0;i<idx.count;i+=3){const a=[0,1,2].map(n=>wakil[idx.getX(i+n)]);for(let n=0;n<3;n++){sambung(a[n],a[(n+1)%3]);sambung(a[(n+1)%3],a[n])}}
    let bobot_=new Map();for(const i of tetangga.keys()){const m=new Map();for(let c=0;c<4;c++){const w=sw.getComponent(i,c);if(w>0)m.set(si.getComponent(i,c),(m.get(si.getComponent(i,c))||0)+w)}bobot_.set(i,m)}
    const dekat_=[...tetangga.keys()].filter(i=>{o.getVertexPosition(i,v).applyMatrix4(o.matrixWorld);return sendi.some(p_=>v.distanceTo(p_)<H*.11)});
    for(let ulang=0;ulang<6;ulang++){const baru=new Map(bobot_);for(const i of dekat_){const m=new Map(),t=tetangga.get(i);for(const [b,w] of bobot_.get(i))m.set(b,w*.5);
        for(const j of t)for(const [b,w] of bobot_.get(j)||[])m.set(b,(m.get(b)||0)+w*.5/t.size);baru.set(i,m)}bobot_=baru}
    const kena_=new Set(dekat_);
    for(let i=0;i<pos.count;i++){const w_=wakil[i];if(!kena_.has(w_))continue;const e=[...bobot_.get(w_)].sort((a,b)=>b[1]-a[1]).slice(0,4),n=e.reduce((a,x)=>a+x[1],0)||1;
      for(let c=0;c<4;c++){si.setComponent(i,c,e[c]?e[c][0]:0);sw.setComponent(i,c,e[c]?e[c][1]/n:0)}}
    si.needsUpdate=sw.needsUpdate=true}}
/* kepalan tangan: model tidak punya tulang jari, jadi telapak asli ditarik ke pergelangan dan diganti bentuk kepal */
const telapak=[],kepalan=[];let sedangKepal=false;
{tokoh.updateMatrixWorld(true);const kulit=meshes.find(o=>o.material.name==='Kulit'),g_=kulit.geometry,pos=g_.attributes.position,si=g_.attributes.skinIndex,sw=g_.attributes.skinWeight,sk=kulit.skeleton;
  for(const k of ['L','R']){const tg=bone['tangan_'+k],j=sk.bones.indexOf(tg),pergelangan=new T.Vector3().setFromMatrixPosition(sk.boneInverses[j].clone().invert()),{arah,panjang}=tg.userData,v=new T.Vector3();
    for(let i=0;i<pos.count;i++){let w=0;for(let c=0;c<4;c++)if(si.getComponent(i,c)===j)w+=sw.getComponent(i,c);if(w<.5)continue;v.fromBufferAttribute(pos,i);telapak.push([i,v.x,v.y,v.z,pergelangan])}
    const keDunia=p=>p.clone().applyMatrix4(sk.boneInverses[j]).applyMatrix4(tg.matrixWorld);
    const p0=keDunia(pergelangan),p1=keDunia(pergelangan.clone().addScaledVector(arah,panjang)),turun=p1.clone().sub(p0).normalize(),R_=H*.03,sisi=k==='L'?1:-1;
    const kp=new T.Group(),bh=mats.Kulit,tambah=(geo,x,y,z,sx=1,sy=1,sz=1,rz=0)=>{const m=new T.Mesh(geo,bh.clone());m.material.map=null;m.position.set(x*R_,y*R_,z*R_);m.scale.set(sx,sy,sz);m.rotation.z=rz;m.castShadow=true;kp.add(m)};
    const warna=bh.color;tambah(new RoundedBoxGeometry(R_*1.5,R_*1.7,R_*1.75,4,R_*.6),0,-.75,0);
    for(let f=0;f<4;f++){tambah(new T.CapsuleGeometry(R_*.24,R_*.75,4,10),sisi*.28,-1.5,-.63+f*.42,1,1,1,PI/2);tambah(new T.SphereGeometry(R_*.25,12,10),-sisi*.5,-1.45,-.63+f*.42)}
    tambah(new T.CapsuleGeometry(R_*.27,R_*.7,4,10),sisi*.72,-.95,.55,1,1,1,sisi*.5);
    kp.position.copy(p0);kp.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),turun);kp.visible=false;scene.add(kp);kp.updateMatrixWorld(true);tg.attach(kp);kepalan.push(kp)}}
function kepal(ya){if(ya===sedangKepal||!kepalan.length)return;sedangKepal=ya;const pos=meshes.find(o=>o.material.name==='Kulit').geometry.attributes.position;
  for(const [i,x,y,z,p] of telapak)ya?pos.setXYZ(i,p.x,p.y,p.z):pos.setXYZ(i,x,y,z);pos.needsUpdate=true;for(const k of kepalan)k.visible=ya}

/* proporsi kartun: kepala diperbesar, ubah 1.2 menjadi 1 untuk bentuk asli */
bone.kepala.scale.setScalar(IMUT?1.42:1.2);

/* titik telapak pada tulang betis, dipakai supaya kaki tidak melayang atau tenggelam */
tokoh.updateMatrixWorld(true);
const tapak=['L','R'].map(k=>{const b=bone['kaki_'+k],p=b.getWorldPosition(new T.Vector3());p.y=0;return [b,b.worldToLocal(p)]});let lantaiHalus=0;

