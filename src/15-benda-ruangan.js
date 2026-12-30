/* ---------- benda kamar dan kamar mandi ---------- */
const bahanB=c=>new T.MeshStandardMaterial({color:c,roughness:.75});
function benda(grup,geo,warna,x,y,z){const m=new T.Mesh(geo,typeof warna==='string'?bahanB(warna):warna);m.position.set(x*H,y*H,z*H);m.castShadow=m.receiveShadow=true;grup.add(m);return m}
const kotak=(w,h,d,r)=>new RoundedBoxGeometry(w*H,h*H,d*H,4,r*H), bola=(r)=>new T.SphereGeometry(r*H,20,14);
const ranjang=new T.Group();ranjang.visible=false;scene.add(ranjang);
const lukis=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t};
const bintang=(c,x,y,r)=>{c.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()};
/* kain selimut: jahitan wajik dengan bintang kecil */
const kainSelimut=lukis(512,256,(c,w,h)=>{c.fillStyle='#f48fb1';c.fillRect(0,0,w,h);c.strokeStyle='#ffffff66';c.lineWidth=3;c.setLineDash([9,7]);
  for(let x=-h;x<w+h;x+=72){c.beginPath();c.moveTo(x,0);c.lineTo(x+h,h);c.moveTo(x+h,0);c.lineTo(x,h);c.stroke()}
  for(let y=0;y<=h;y+=72)for(let x=36;x<w;x+=72){c.fillStyle=(x+y)%144<72?'#fff3b0':'#ffffff';bintang(c,x,y+36,11)}});
/* permukaan selimut yang menggembung dan berkerut halus */
function gembung(lebar,tinggi,tebal,kerut){const nx=48,ny=28,pos=[],uv=[],idx=[];
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny,a=v*2-1,b=u*2-1;
    const isi=Math.pow(max(0,1-a*a*a*a),.5)*Math.pow(max(0,1-Math.pow(b,8)),.5);
    pos.push((u-.5)*lebar*H,(v-.5)*tinggi*H,(tebal*isi+kerut*sin(u*17+v*5)*sin(v*11+u*3)*isi-.06*(1-isi))*H);uv.push(u,v)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;idx.push(k,k+1,k+nx+2,k,k+nx+2,k+nx+1)}
  const g_=new T.BufferGeometry();g_.setAttribute('position',new T.Float32BufferAttribute(pos,3));g_.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g_.setIndex(idx);g_.computeVertexNormals();return g_}
benda(ranjang,kotak(1.3,.5,.12,.06),'#fdf1f4',0,.34,-.23);                      /* kasur */
const bantal=benda(ranjang,gembung(.5,.46,.1,.006),new T.MeshStandardMaterial({color:'#ffffff',roughness:.9}),-.36,.37,-.16);bantal.rotation.z=.07;
/* kepala ranjang melengkung berhias bintang */
{const lengkung=(w,h)=>{const s_=new T.Shape(),a=w*H/2;s_.moveTo(-a,0);s_.lineTo(-a,h*H-a);s_.absarc(0,h*H-a,a,PI,0,true);s_.lineTo(a,0);return new T.ExtrudeGeometry(s_,{depth:.06*H,bevelEnabled:true,bevelSize:.014*H,bevelThickness:.014*H,bevelSegments:3,curveSegments:24})};
  benda(ranjang,lengkung(.22,.82),'#b97a4e',-.69,0,-.15);benda(ranjang,lengkung(.18,.5),'#b97a4e',.69,0,-.15);
  const bt=new T.Shape();for(let i=0;i<10;i++){const a=i*PI/5+PI/2,q=(i%2?.022:.05)*H;bt[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}
  benda(ranjang,new T.ExtrudeGeometry(bt,{depth:.02*H,bevelEnabled:false}),'#ffd35c',-.69,.68,-.07)}
benda(ranjang,kotak(1.34,.11,.4,.035),'#9a623e',0,.09,-.03);                   /* rangka */
for(const x of [-.62,.62])benda(ranjang,bola(.04),'#7c4c2f',x,.03,.14);
const selimut=benda(ranjang,gembung(.84,.47,.11,.008),new T.MeshStandardMaterial({map:kainSelimut,roughness:.95,side:T.DoubleSide}),.245,.33,.1);
const lipatan=benda(ranjang,gembung(.13,.47,.075,.004),new T.MeshStandardMaterial({color:'#fffdf8',roughness:.9,side:T.DoubleSide}),-.13,.33,.14);
/* bulan, bintang, dan cahaya lampu tidur */
const tempelan=(tex,w,x,y,z,campur)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex,transparent:true,depthWrite:false,blending:campur||T.NormalBlending}));m.scale.set(w*H,w*H,1);m.position.set(x*H,y*H,z*H);ranjang.add(m);return m};
const cahaya=lukis(128,128,c=>{const k=c.createRadialGradient(64,64,0,64,64,64);k.addColorStop(0,'#ffd98a');k.addColorStop(.35,'#ffc86655');k.addColorStop(1,'#ffc86600');c.fillStyle=k;c.fillRect(0,0,128,128)});
tempelan(cahaya,.9,-.5,.75,-.3,T.AdditiveBlending);
tempelan(lukis(128,128,c=>{c.fillStyle='#fff2b8';c.beginPath();c.arc(64,64,46,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(86,50,40,0,7);c.fill()}),.24,.36,1.02,-.3);
const titikBintang=lukis(64,64,c=>{c.fillStyle='#fff6c9';bintang(c,32,32,28)});
const kerlip=[[-.34,.98,.07],[-.1,1.13,.05],[.1,.86,.06],[.55,.82,.045],[.2,1.2,.04],[-.52,1.18,.05]].map(([x,y,r])=>tempelan(titikBintang,r,x,y,-.3));
const bak=new T.Group();bak.visible=false;scene.add(bak);
/* bak porselen lonjong: diputar dari satu garis tepi, lalu dipipihkan */
const porselen=new T.MeshStandardMaterial({color:'#ffffff',roughness:.12,metalness:.05,side:T.DoubleSide});
const emas=new T.MeshStandardMaterial({color:'#f0b642',roughness:.25,metalness:.7});
{const garis=[[0,.004],[.235,.006],[.3,.08],[.325,.2],[.335,.33],[.345,.385],[.372,.4],[.375,.425],[.35,.438],[.318,.425],[.305,.38]].map(([r,y])=>new T.Vector2(r*H,y*H));
  const tub=new T.Mesh(new T.LatheGeometry(garis,64),porselen);tub.scale.z=.66;tub.position.z=.05*H;tub.castShadow=tub.receiveShadow=true;bak.add(tub)}
const muka=new T.Mesh(new T.CircleGeometry(.318*H,48),new T.MeshStandardMaterial({color:'#8fd8f5',roughness:.05,transparent:true,opacity:.75}));muka.rotation.x=-PI/2;muka.scale.y=.66;muka.position.set(0,.385*H,.05*H);bak.add(muka);
for(const x of [-.27,.27])benda(bak,bola(.04),emas,x,.04,.19);
/* gundukan busa: ratusan gelembung kecil yang digambar sekaligus supaya ringan */
const bahanBusa=new T.MeshStandardMaterial({color:'#ffffff',roughness:.35,emissive:'#cfe9ff',emissiveIntensity:.28});
function gundukan(n,pusat,sebar,besar){const m=new T.InstancedMesh(new T.SphereGeometry(1,10,8),bahanBusa,n),o=new T.Object3D();
  for(let i=0;i<n;i++){const [x,y,z]=pusat(i);o.position.set((x+(random()-.5)*sebar)*H,(y+(random()-.5)*sebar*.6)*H,(z+(random()-.5)*sebar)*H);o.scale.setScalar((besar[0]+random()*random()*(besar[1]-besar[0]))*H);o.updateMatrix();m.setMatrixAt(i,o.matrix)}
  m.frustumCulled=false;return m}
bak.add(gundukan(260,i=>{const a=random()*PI*2,r=Math.sqrt(random());return [Math.cos(a)*r*.32,.425+(1-r)*.015,.05+Math.sin(a)*r*.19]},.02,[.012,.042]));
bak.add(gundukan(50,i=>{const u=random();return [(u<.5?-.31:.31)+(random()-.5)*.1,.445,.09+random()*.1]},.03,[.012,.036]));
/* bebek karet */
const bebek=new T.Group();bak.add(bebek);
{const kuning=new T.MeshStandardMaterial({color:'#ffd420',roughness:.2}),jingga=new T.MeshStandardMaterial({color:'#ff8a1f',roughness:.35});
  const b1=benda(bebek,bola(.058),kuning,0,0,0);b1.scale.set(1.2,.85,1);benda(bebek,bola(.04),kuning,-.038,.065,.005);
  const ekor=benda(bebek,new T.ConeGeometry(.026*H,.05*H,14),kuning,.07,.025,0);ekor.rotation.z=-.9;
  const paruh=benda(bebek,new T.ConeGeometry(.018*H,.036*H,14),jingga,-.084,.057,.008);paruh.rotation.z=PI/2;paruh.scale.z=1.4;
  for(const z of [-.014,.03])benda(bebek,bola(.007),'#22140f',-.062,.078,z);bebek.position.set(.21*H,.435*H,.22*H)}
/* pancuran */
const krom=new T.MeshStandardMaterial({color:'#d5dee6',roughness:.2,metalness:.85});
benda(bak,new T.CylinderGeometry(.014*H,.014*H,.8*H,14),krom,.37,.78,-.16);
benda(bak,new T.CylinderGeometry(.014*H,.014*H,.27*H,14),krom,.24,1.18,-.14).rotation.z=PI/2;
benda(bak,new T.CylinderGeometry(.028*H,.085*H,.055*H,24),krom,.11,1.155,-.1);
/* busa di puncak kepala saat digosok */
const jambul=gundukan(70,i=>{const a=random()*PI*2,r=Math.sqrt(random());return [Math.cos(a)*r*.14,.93+(1-r)*.065,.02+Math.sin(a)*r*.11]},.02,[.016,.046]);
jambul.visible=false;scene.add(jambul);jambul.updateMatrixWorld(true);bone.kepala.attach(jambul);
/* gelembung sabun bening berpelangi */
const gbrGelembung=lukis(128,128,c=>{const k=c.createRadialGradient(64,64,30,64,64,62);k.addColorStop(0,'#ffffff08');k.addColorStop(.72,'#bfe8ff55');k.addColorStop(.86,'#f3c4ff99');k.addColorStop(.95,'#ffffffee');k.addColorStop(1,'#ffffff00');c.fillStyle=k;c.beginPath();c.arc(64,64,63,0,7);c.fill();c.fillStyle='#ffffffee';c.beginPath();c.ellipse(44,40,13,8,-.7,0,7);c.fill()});
const air=new T.Group();bak.add(air);const gAir=new T.SphereGeometry(.0055*H,6,5),mAir=new T.MeshBasicMaterial({color:'#bfe9ff',transparent:true,opacity:.7});
for(let i=0;i<70;i++){const m=new T.Mesh(gAir,mAir);m.userData={x:(random()-.5),z:random(),f:random()};m.scale.y=2.4;air.add(m)}
function aturBenda(){bak.visible=ruang==='mandi';ranjang.visible=rebah;lantai.visible=!rebah}

/* ---------- aksesori 3D di kepala ---------- */
S.aks=S.aks||[];S.pakai=S.pakai||[];
const AKSESORI=[['topi','🧢','Topi merah',15],['iket','🪢','Iket Sunda',20],['caping','👒','Caping',25],['baret','🎨','Baret',30],['kacamata','👓','Kacamata',25],['bando','🎀','Bando',20],['kucing','🐱','Bando kucing',45],['baling','🚁','Baling-baling',60],['penyihir','🧙','Penyihir',90],['awan','☁️','Awan',70],['mahkota','👑','Mahkota',80],['juara','🏆','Ikat juara',50],['sate','🍢','Topi sate',55]];
const TUTUPCEPOL=['topi','caping','baret','baling','penyihir','mahkota','sate','iket'];
const M1=(geo,o,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,new T.MeshStandardMaterial({roughness:.75,...o}));m.position.set(x,y,z);m.castShadow=true;return m};
function buatTopi(id) { // satuan kepala: jari-jari .335, titik nol di tengah kepala
  const g = new T.Group(), A_ = (geo, c, x, y, z, o) => { const m = M1(geo, { color: c, ...o }, x, y, z); g.add(m); return m; }, kubah = (r, c, y, th = .5) => A_(new T.SphereGeometry(r, 32, 20, 0, PI * 2, 0, PI * th), c, 0, y, -.02);
  if (id === 'topi') { kubah(.365, '#c9302a', .03); const l = A_(new T.CylinderGeometry(.24, .24, .02, 28, 1, false, -PI / 2, PI), '#a3201c', 0, .07, .26); l.scale.z = .9; l.rotation.x = .12; A_(new T.SphereGeometry(.03, 10, 8), '#f4f1ea', 0, .395, -.02); }
  else if (id === 'iket') { const a = A_(new T.TorusGeometry(.325, .06, 10, 36), '#7c2f24', 0, .13, -.02); a.rotation.x = PI / 2; a.scale.z = 1.3; kubah(.35, '#8d3a2c', .05, .42); for (const s of [-1, 1]) { const q = A_(new T.ConeGeometry(.06, .22, 10), '#7c2f24', s * .06, .16, -.4); q.rotation.set(-.9, 0, s * .6); } for (let i = 0; i < 7; i++) { const t = (i - 3) * .32; A_(new T.SphereGeometry(.018, 8, 6), '#e9c46a', Math.sin(t) * .385, .15, Math.cos(t) * .385 - .02); } }
  else if (id === 'caping') { const c = A_(new T.ConeGeometry(.62, .36, 30), '#d9b878', 0, .34, -.02, { roughness: .95 }); c.castShadow = true; for (let i = 1; i < 5; i++) { const r = A_(new T.TorusGeometry(.62 * i / 5, .006, 6, 36), '#a8844a', 0, .52 - .36 * i / 5, -.02); r.rotation.x = PI / 2; } }
  else if (id === 'baret') { const c = kubah(.4, '#6d2b4a', .14, .5); c.scale.y = .55; c.rotation.z = -.22; const b = A_(new T.TorusGeometry(.33, .025, 8, 32), '#4f1d35', 0, .15, -.02); b.rotation.x = PI / 2; b.rotation.y = -.1; A_(new T.CylinderGeometry(.012, .012, .06, 8), '#4f1d35', .05, .37, -.02); }
  else if (id === 'kucing') { const b = A_(new T.TorusGeometry(.35, .014, 8, 30, PI), '#2b2a2c', 0, 0, .02); b.castShadow = false; for (const s of [-1, 1]) { const c = A_(new T.ConeGeometry(.09, .17, 18), '#2b2a2c', s * .2, .35, .02), d = A_(new T.ConeGeometry(.055, .11, 18), '#f29fb2', s * .2, .345, .055); c.scale.z = d.scale.z = .55; c.rotation.z = d.rotation.z = -s * .35; } }
  else if (id === 'baling') { const w = ['#1f5fc0', '#f0b429', '#c9302a', '#2f9a4a']; for (let i = 0; i < 8; i++) A_(new T.SphereGeometry(.365, 6, 16, i * PI / 4, PI / 4, 0, PI * .5), w[i % 4], 0, .04, -.02); A_(new T.CylinderGeometry(.012, .012, .14, 8), '#8a8f92', 0, .46, -.02); const p = new T.Group(); p.position.set(0, .53, -.02); for (const s of [-1, 1]) { const m = M1(new T.SphereGeometry(.13, 14, 8), { color: s > 0 ? '#c9302a' : '#f0b429' }, s * .14, 0, 0); m.scale.set(1, .1, .35); m.rotation.x = s * .3; p.add(m); } g.add(p); g.userData.putar = p; }
  else if (id === 'penyihir') { A_(new T.CylinderGeometry(.56, .56, .025, 36), '#4a2f7a', 0, .17, -.02); const c = A_(new T.ConeGeometry(.33, .72, 28), '#5a3a94', 0, .53, -.03); c.rotation.x = -.12; const b = A_(new T.TorusGeometry(.31, .03, 8, 32), '#f0b429', 0, .22, -.02); b.rotation.x = PI / 2; }
  else if (id === 'awan') { for (const [x, y, z, r] of [[0, 0, 0, .17], [.17, -.02, .02, .12], [-.18, -.02, 0, .13], [.05, .02, .13, .11], [-.06, .02, -.13, .12]]) A_(new T.SphereGeometry(r, 18, 14), '#ffffff', x, .72 + y, z - .04, { roughness: 1 }); g.userData.ayun = 1; }
  else if (id === 'mahkota') { const m = { metalness: .75, roughness: .22, envMapIntensity: 1.4, side: T.DoubleSide }; A_(new T.CylinderGeometry(.27, .25, .11, 32, 1, true), '#ffc928', 0, .33, -.02, m); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2, s = Math.sin(a), c = Math.cos(a); A_(new T.ConeGeometry(.055, .15, 14), '#ffc928', s * .262, .44, c * .262 - .02, m); A_(new T.SphereGeometry(.02, 10, 8), '#fff2b0', s * .268, .525, c * .268 - .02, m); A_(new T.SphereGeometry(.024, 10, 8), i % 2 ? '#d8326a' : '#2d8fd0', s * .272, .34, c * .272 - .02, { roughness: .15 }); } }
  else if (id === 'juara') { const b = A_(new T.CylinderGeometry(.352, .352, .085, 36, 1, true), '#f4f1ea', 0, .12, -.01, { side: T.DoubleSide }); b.scale.z = 1.02; A_(new T.CylinderGeometry(.354, .354, .028, 36, 1, true), '#c9302a', 0, .12, -.01, { side: T.DoubleSide }); for (const s of [-1, 1]) { const q = A_(new T.CapsuleGeometry(.03, .2, 4, 8), '#f4f1ea', s * .05, .02, -.38); q.rotation.set(.3, 0, s * .35); } }
  else if (id === 'sate') { const a = kubah(.36, '#6d3a2c', .05, .42); a.scale.y = .9; A_(new T.CylinderGeometry(.013, .013, .62, 8), '#d9b878', 0, .68, -.02); for (let i = 0; i < 6; i++) A_(new T.SphereGeometry(.07 - i * .005, 18, 12), '#f1ede5', 0, .42 + i * .095, -.02); }
  return g;
}

const pasangan={},ukKepala={};let putarTopi=null;
{ /* ukur kepala pada pose diam */
  const kotakW=new T.Box3().setFromObject(meshes.find(o=>o.material.name==='Wajah'),true);
  const cx=(kotakW.min.x+kotakW.max.x)/2,lebar=kotakW.max.x-kotakW.min.x,depan=kotakW.max.z,tinggi=kotakW.max.y-kotakW.min.y;
  const kepala=new T.Box3();for(const o of meshes)if(/Rambut|Wajah|Kulit/.test(o.material.name)){const b=new T.Box3().setFromObject(o,true);if(o.material.name==='Rambut')kepala.union(b)}
  const kz=(kepala.min.z+kepala.max.z)/2,dahi=kotakW.max.y,r=lebar*.62;
  const M=(geo,warna,x=0,y=0,z=0,o={})=>{const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:warna,roughness:.55,side:T.DoubleSide,...o}));m.position.set(x,y,z);m.castShadow=true;return m};
  const grup=(id,...isi)=>{const g=new T.Group();g.add(...isi);g.visible=false;scene.add(g);g.updateMatrixWorld(true);bone.kepala.attach(g);pasangan[id]=g};
  const my=kotakW.min.y+tinggi*.43,mx=lebar*.23,lensa=x=>M(new T.TorusGeometry(lebar*.17,lebar*.02,10,32),'#d9436a',cx+x,my,depan+lebar*.03);
  grup('kacamata',lensa(-mx),lensa(mx),M(new T.BoxGeometry(lebar*.13,lebar*.025,lebar*.025),'#d9436a',cx,my+lebar*.05,depan+lebar*.04));
  /* ukuran tempurung rambut (tanpa cepol) di atas garis dahi */
  const garisDahi=kotakW.min.y+tinggi*.74,vr=new T.Vector3(),xs=[],ys=[],zs=[];
  for(const o of meshes){if(o.material.name!=='Rambut')continue;let p_=o,bun=false;while(p_){if(p_.name==='Cepol')bun=true;p_=p_.parent}if(bun)continue;
    const n=o.geometry.attributes.position.count;for(let i=0;i<n;i++){o.getVertexPosition(i,vr).applyMatrix4(o.matrixWorld);if(vr.y>garisDahi){xs.push(vr.x);ys.push(vr.y);zs.push(vr.z)}}}
  const persen=(a,k)=>[...a].sort((p,q)=>p-q)[Math.floor((a.length-1)*k)];
  const RX=(persen(xs,.985)-persen(xs,.015))/2,RZ=(persen(zs,.985)-persen(zs,.015))/2,TX=(persen(xs,.985)+persen(xs,.015))/2,TZ=(persen(zs,.985)+persen(zs,.015))/2,PUNCAK=persen(ys,.99);
  Object.assign(ukKepala,{TX,TZ,RX,RZ,PUNCAK,garisDahi});
  /* satuan asli tiap topi: [jari-jari, tinggi tepi bawah, tinggi puncak], lalu tinggi tepi dan puncak yang dituju */
  const UKURAN={topi:[.365,.03,.395],iket:[.355,.08,.4],baret:[.4,.14,.36],baling:[.365,.04,.405],sate:[.36,.05,.38],kucing:[.35,0,.35],
    caping:[.42,.17,.52],penyihir:[.36,.17,.89],juara:[.352,.08,.16],mahkota:[.262,.275,.52],awan:[.33,.55,.89]};
  const TUJU={kucing:[garisDahi-H*.04,PUNCAK+H*.012],juara:[garisDahi-H*.012,garisDahi+H*.02],mahkota:[PUNCAK-H*.028,PUNCAK+H*.075],awan:[PUNCAK+H*.03,PUNCAK+H*.11]};
  for(const [id] of AKSESORI){if(!UKURAN[id])continue;const [r0,bawah,atas]=UKURAN[id],[tb,ta]=TUJU[id]||[garisDahi,PUNCAK+H*(id==='caping'?.06:id==='penyihir'?.2:.02)];
    const g=buatTopi(id),wadah=new T.Group(),lebar_=id==='mahkota'?.66:id==='awan'?.7:id==='kucing'?1.03:id==='juara'?1.17:1.12;
    const sx=RX*lebar_/r0,sz=RZ*lebar_/r0,sy=(ta-tb)/(atas-bawah);
    wadah.add(g);wadah.scale.set(sx,sy,sz);wadah.position.set(TX,tb-bawah*sy,TZ+.02*sz);wadah.visible=false;scene.add(wadah);wadah.updateMatrixWorld(true);bone.kepala.attach(wadah);pasangan[id]=wadah;if(g.userData.putar)putarTopi=g.userData.putar}
  /* bando: setengah lingkaran menempel di atas kepala, pita di samping */
  {const lengkung=new T.Group(),tengahY=garisDahi-H*.035,tinggiB=PUNCAK+H*.02-tengahY,busur=[];for(let i=0;i<=24;i++){const u=i/24*PI;busur.push(new T.Vector3(-Math.cos(u)*RX*1.03,sin(u)*tinggiB,0))}
    lengkung.add(M(new T.TubeGeometry(new T.CatmullRomCurve3(busur),40,H*.012,10),'#ff5d8f'));
    const u=PI*.68,px=-Math.cos(u)*RX*1.03,py=sin(u)*tinggiB,r_=RX*.2;
    for(const sisi of [-1,1]){const c=M(new T.ConeGeometry(r_,r_*1.6,16),'#ff5d8f',px+sisi*r_*.8,py+H*.008,H*.006);c.rotation.z=sisi*PI/2;c.scale.z=.6;lengkung.add(c)}
    lengkung.add(M(new T.SphereGeometry(r_*.42,14,10),'#ffd1df',px,py+H*.008,H*.01));
    lengkung.position.set(TX,tengahY,TZ+RZ*.12);lengkung.visible=false;scene.add(lengkung);lengkung.updateMatrixWorld(true);bone.kepala.attach(lengkung);pasangan.bando=lengkung}}
const cepol=[];gltf.scene.traverse(o=>{if(o.name==='Cepol')cepol.push(o)});
function pasangAks(){for(const [id] of AKSESORI)pasangan[id].visible=S.pakai.includes(id);for(const c of cepol)c.visible=!S.pakai.some(x=>TUTUPCEPOL.includes(x));if(typeof pasangan.kembang!=='undefined')pasangan.kembang.visible=!!bajuKini().kembang&&!S.pakai.some(x=>TUTUPCEPOL.includes(x))}
function beliAks(id){if(!bangun())return;audio();const [,,n]=AKSESORI.find(a=>a[0]===id);
  if(S.pakai.includes(id))S.pakai=S.pakai.filter(x=>x!==id);
  else{if(id!=='kacamata')S.pakai=S.pakai.filter(x=>x==='kacamata');S.pakai.push(id);mulai('lambai',1.6);say(n+' baruku!');hambur(['✨'],6,'kepala',.1)}
  pasangAks();hud();isi()}
/* ---------- lembar permainan ---------- */
function lembar(html){$('isiLembar').innerHTML=html;$('lembar').hidden=false}
function tutupLembar(){$('lembar').hidden=true;main=null;isi()}
/* bola di taman */
const bolaM=new T.Mesh(new T.SphereGeometry(H*.075,24,18),new T.MeshStandardMaterial({color:'#ff6b4a',roughness:.45}));bolaM.castShadow=true;bolaM.visible=false;scene.add(bolaM);
for(const rz of [0,PI/2]){const c=new T.Mesh(new T.TorusGeometry(H*.0755,H*.008,8,40),new T.MeshStandardMaterial({color:'#fff'}));c.rotation.y=rz;bolaM.add(c)}


/* ---------- ruangan 3D: model hasil Blender dengan cahaya yang sudah dipanggang ke tekstur ---------- */
const rumah=new Map();let rumahKini=null;
function pasangRumah(){
  const nama=ruang,ada=rumah.get(nama);
  for(const [n,o] of rumah)if(o&&o.scene_)o.scene_.visible=n===nama;
  rumahKini=ada&&ada.scene_?ada:null;$('ruang').classList.toggle('tiga',!!rumahKini);gelapkan();
  if(ada)return;const w={};rumah.set(nama,w);
  new GLTFLoader().load('ruang/'+nama+'.glb',g_=>{const sc=g_.scene;w.bahan=[];sc.scale.setScalar(H);
    sc.traverse(o=>{if(!o.isMesh)return;const lama=o.material,m=new T.MeshBasicMaterial({map:lama.map||lama.emissiveMap,side:T.DoubleSide,toneMapped:false});if(m.map)m.map.anisotropy=4;m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n  float abu=dot(gl_FragColor.rgb,vec3(.3,.6,.1));gl_FragColor.rgb=mix(mix(gl_FragColor.rgb,vec3(abu),.18),vec3(1.0,.95,.93),.22);')};o.material=m;o.frustumCulled=false;w.bahan.push(m)});
    w.scene_=sc;scene.add(sc);if(ruang===nama)pasangRumah();else sc.visible=false},undefined,()=>rumah.delete(nama))}
function gelapkan(){if(rumahKini)for(const m of rumahKini.bahan)m.color.set(tidur?'#565d8f':'#ffffff')}
lantai.position.y=H*.012;
/* geser layar di bagian kosong untuk melihat-lihat ruangan */
let geserX=null,arah=0,arahTuju=0;
addEventListener('pointerup',()=>geserX=null);addEventListener('pointercancel',()=>geserX=null);

