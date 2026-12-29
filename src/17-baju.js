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
  {id:'astronot',n:'Astronot',h:0,lg:'#eef1f6',cl:'#dfe4ec',sp:'#8d97a8',panjang:1,helm:1,ransel:1}];
S.lemari=S.lemari||['kaus'];S.bajuId=S.bajuId||'kaus';
function bajuKini(){return BAJU.find(b=>b.id===S.bajuId)||BAJU[0]}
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
/* bagian yang menempel di kepala disembunyikan saat mandi dan berbaring */
let rupaKini=null,topiHujan=null;
function hiasKepala(){const b=rupaKini||bajuKini(),lepas=rebah||aksi==='mandi';tudung.visible=false;if(!topiHujan&&pasangan.topi){topiHujan=pasangan.topi.clone();const kuning=new T.MeshStandardMaterial({color:'#ffd21f',roughness:.35}),jingga=new T.MeshStandardMaterial({color:'#f0a81c',roughness:.4});let n=0;topiHujan.traverse(o=>{if(o.isMesh)o.material=n++===1?jingga:kuning});pasangan.topi.parent.add(topiHujan)}if(topiHujan)topiHujan.visible=!!b.tudung&&!lepas;helm.visible=!!b.helm&&!lepas;return !!b.tudung||!!b.helm}
function rupa(b){rupaKini=b;const asli_=b.id==='kaus';
  for(const [n,w] of [['Kaus',b.lg],['Celana',b.cl],['Sepatu',b.sp]]){const m=mats[n];if(!m)continue;if(asli_){m.map=asal[n].map;m.color.copy(asal[n].c)}else if(n==='Kaus'){m.map=kain(b);m.color.set('#fff')}else{m.map=null;m.color.set(w)}m.needsUpdate=true}
  bahanKain.map=asli_?null:mats.Kaus.map;bahanKain.color.set('#fff');bahanKain.needsUpdate=true;
  for(const m of lenganPanjang)m.visible=!!b.panjang;rok.visible=!!b.rok;if(b.cl)bahanRok.color.set(b.cl);tali.visible=tas.visible=!!b.tas;if(b.tas)bahanTas.color.set(b.tas);
  /* mantel pendek selutut; kain kebaya sampai mata kaki */
  if(b.mantel){const bawah=H*.2,atas_=rokAsal.y+rokAsal.sy*H*.29;rok.position.y=bawah;rok.scale.set(rokAsal.sx*1.42,(atas_-bawah)/(H*.29),rokAsal.sz*1.5)}
  else{rok.position.y=rokAsal.y;rok.scale.set(rokAsal.sx,rokAsal.sy,rokAsal.sz)}
  ikat.visible=!!b.ikat;if(b.ikat)bahanIkat.color.set(b.ikat);stetos.visible=!!b.stetos;ransel.visible=!!b.ransel;if(b.tudung)bahanTudung.color.set(b.tudung);hiasKepala();pasangAks()}
function pakai(id){clearTimeout(tJubah);S.bajuId=id;rupa(bajuKini())}
let tJubah=0;
const rupaSementara=id=>rupa(BAJU.find(x=>x.id===id));
function beliBaju(id){if(!bangun())return;audio();const b=BAJU.find(x=>x.id===id);
  pakai(id);hud();mulai('lambai',1.6);say(b.n+' ini bagus tidak?');hambur(['✨'],8,'badan',.1);isi()}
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

