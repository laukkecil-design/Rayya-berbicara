/* ---------- avatar ---------- */
window.createImageBitmap=undefined; /* gambar tekstur dimuat lewat <img> */
const bytes=Uint8Array.from(atob(window.AVATAR_GLB.glb),c=>c.charCodeAt(0));
/* avatar-glb.js dipadatkan: posisi dan uv disimpan sebagai bilangan bulat dengan pengali "skala"; kembalikan ke pecahan */
function bongkar(B){
  const dv=new DataView(B.buffer),nj=dv.getUint32(12,true),J=JSON.parse(new TextDecoder().decode(B.subarray(20,20+nj))),O=28+nj,bin=B.subarray(O,O+dv.getUint32(20+nj,true));
  const tambah=[];let ujung=(bin.length+3)&~3;
  for(const a of J.accessors){if(!a.skala)continue;const v=J.bufferViews[a.bufferView],n={VEC2:2,VEC3:3}[a.type],lk=v.byteStride||n*2,f=new Float32Array(a.count*n),lo=Array(n).fill(Infinity),hi=Array(n).fill(-Infinity);
    for(let i=0;i<a.count;i++)for(let k=0;k<n;k++){const x=dv.getInt16(O+(v.byteOffset||0)+(a.byteOffset||0)+i*lk+k*2,true)*a.skala;f[i*n+k]=x;lo[k]=min(lo[k],x);hi[k]=max(hi[k],x)}
    a.bufferView=J.bufferViews.push({buffer:0,byteOffset:ujung,byteLength:f.byteLength})-1;a.byteOffset=0;a.componentType=5126;a.min=lo;a.max=hi;delete a.skala;tambah.push([ujung,f]);ujung+=f.byteLength}
  J.buffers[0].byteLength=ujung;
  let teks=JSON.stringify(J);teks+=' '.repeat((4-new TextEncoder().encode(teks).length%4)%4);const tj=new TextEncoder().encode(teks);
  const out=new Uint8Array(28+tj.length+ujung),d=new DataView(out.buffer);
  [0x46546C67,2,out.length,tj.length,0x4E4F534A].forEach((x,i)=>d.setUint32(i*4,x,true));out.set(tj,20);d.setUint32(20+tj.length,ujung,true);d.setUint32(24+tj.length,0x004E4942,true);
  const o=28+tj.length;out.set(bin,o);for(const [at,f] of tambah)out.set(new Uint8Array(f.buffer),o+at);return out.buffer}
const gltf=await new GLTFLoader().parseAsync(bongkar(bytes),'');
const tokoh=new T.Group();tokoh.add(gltf.scene);scene.add(tokoh);
const bone={},mats={},meshes=[];
gltf.scene.traverse(o=>{if(o.isBone)bone[o.name]=o;if(o.isMesh){o.castShadow=true;o.frustumCulled=false;meshes.push(o);mats[o.material.name]=o.material;o.material.side=T.DoubleSide}});
/* bentuk imut: kaki lebih pendek, badan dan kaki lebih gemuk, pipi tembam. Ubah IMUT menjadi false untuk bentuk asli */
const IMUT=true;
if(IMUT){tokoh.updateMatrixWorld(true);const sk=meshes[0].skeleton,no=n=>sk.bones.findIndex(b=>b.name===n),letak=n=>new T.Vector3().setFromMatrixPosition(sk.boneInverses[no(n)].clone().invert());
  const zh=letak('paha_L').y,za=.13,ganti=y=>y>zh?y-(zh-za)*.2:y>za?za+(y-za)*.8:y,pahaX={'-1':0,'1':0};
  for(const k of ['L','R']){const x=letak('paha_'+k).x;pahaX[x>0?1:-1]=x}
  /* ukuran wajah, untuk letak pipi */
  const wj=new T.Box3(),v=new T.Vector3();for(const o of meshes)if(o.material.name==='Wajah'){const a=o.geometry.attributes.position;for(let i=0;i<a.count;i++)wj.expandByPoint(v.fromBufferAttribute(a,i).applyMatrix4(o.bindMatrix))}
  const lebar=wj.max.x-wj.min.x,tg=wj.max.y-wj.min.y,cx=(wj.max.x+wj.min.x)/2,leher=letak('kepala').z;
  const pipi=[-1,1].map(q=>({q,c:new T.Vector3(cx+q*lebar*.27,wj.min.y+tg*.19,wj.max.z-lebar*.13),arah:new T.Vector3(q,-.12,.75).normalize()}));
  const sudah=new Set();
  for(const o of meshes){const g_=o.geometry;if(sudah.has(g_))continue;sudah.add(g_);const pos=g_.attributes.position,si=g_.attributes.skinIndex,sw=g_.attributes.skinWeight,balik=o.bindMatrix.clone().invert(),kulit=/^(Wajah|Kulit)$/.test(o.material.name);
    for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(o.bindMatrix);let badan=0,kaki=0;
      for(let c=0;c<4;c++){const b=sk.bones[si.getComponent(i,c)],w=sw.getComponent(i,c);if(!b||!w)continue;if(/^(badan|pinggul)$/.test(b.name))badan+=w;else if(/^(paha|lutut)/.test(b.name))kaki+=w}
      if(kulit&&v.z>leher)for(const P of pipi){const d=v.distanceTo(P.c)/(lebar*.16);if(d<1.6){const k=Math.exp(-d*d*1.8)*max(0,min(1,(wj.min.y+tg*.34-v.y)/(tg*.08)));v.addScaledVector(P.arah,lebar*.075*k)}}
      if(kaki>0){const px=pahaX[v.x>0?1:-1];v.x+=(v.x-px)*.13*kaki;v.z*=1+.12*kaki}
      if(badan>0){v.x*=1+.09*badan;v.z*=1+.13*badan}
      v.y=ganti(v.y);v.applyMatrix4(balik);pos.setXYZ(i,v.x,v.y,v.z)}
    pos.needsUpdate=true;g_.computeBoundingSphere();g_.computeBoundingBox()}
  /* sendi ikut turun supaya gerakannya tetap pas */
  const geser=new Map(sk.bones.map((b,i)=>{const p_=new T.Vector3().setFromMatrixPosition(sk.boneInverses[i].clone().invert());return [b,new T.Vector3(0,ganti(p_.y)-p_.y,0)]}));
  const urut=[];gltf.scene.traverse(o=>{if(o.isBone)urut.push(o)});
  for(const b of urut){const d=geser.get(b);if(!d)continue;const induk=geser.get(b.parent),r_=d.clone();if(induk)r_.sub(induk);
    const q=b.parent.getWorldQuaternion(new T.Quaternion()).invert();b.position.add(r_.applyQuaternion(q))}
  sk.bones.forEach((b,i)=>{const m=sk.boneInverses[i].clone().invert(),p_=new T.Vector3().setFromMatrixPosition(m);m.setPosition(p_.x,ganti(p_.y),p_.z);sk.boneInverses[i].copy(m.invert())});
  for(const o of meshes)o.bind(o.skeleton===sk?sk:new T.Skeleton(o.skeleton.bones,sk.boneInverses),o.bindMatrix);
  tokoh.updateMatrixWorld(true)}

/* tulang tambahan: perut, dada, leher, bahu, pergelangan tangan, dan pergelangan kaki.
   Tiap tulang baru mengambil sebagian bobot kulit dari tulang lama, dengan peralihan halus. */
tokoh.updateMatrixWorld(true);
{const sk0=meshes[0].skeleton,tulang=[...sk0.bones],balik=sk0.boneInverses.map(m=>m.clone()),V=()=>new T.Vector3();
  const no=n=>tulang.indexOf(bone[n]),ikat=n=>balik[no(n)].clone().invert(),letak=n=>V().setFromMatrixPosition(ikat(n));
  const haluskan=(a,b,x)=>{const k=max(0,min(1,(x-a)/(b-a)));return k*k*(3-2*k)};
  /* siapkan bobot sebagai pecahan */
  const sudah=new Set(),data=[];
  for(const o of meshes){const g_=o.geometry;if(sudah.has(g_))continue;sudah.add(g_);const si=g_.attributes.skinIndex,sw=g_.attributes.skinWeight,pos=g_.attributes.position,n=pos.count,I=new Uint16Array(n*4),W=new Float32Array(n*4),P=[];
    for(let i=0;i<n;i++){for(let c=0;c<4;c++){I[i*4+c]=si.getComponent(i,c);W[i*4+c]=sw.getComponent(i,c)}P.push(V().fromBufferAttribute(pos,i).applyMatrix4(o.bindMatrix))}
    data.push({g_,I,W,P})}
  function tambah(nama,induk,titik,dari,porsi){
    const b=new T.Bone();b.name=nama;const dunia=ikat(induk),lokal=titik.clone().applyMatrix4(balik[no(induk)]);b.position.copy(lokal);bone[induk].add(b);
    const id=tulang.length;tulang.push(b);balik.push(dunia.multiply(new T.Matrix4().makeTranslation(lokal.x,lokal.y,lokal.z)).invert());bone[nama]=b;
    const asalId=dari.map(no);
    for(const {I,W,P} of data)for(let i=0;i<P.length;i++){const f=porsi(P[i]);if(f<=0)continue;
      for(let c=0;c<4;c++)if(asalId.includes(I[i*4+c])&&W[i*4+c]>0){let kosong=-1;for(let d=0;d<4;d++)if(W[i*4+d]===0){kosong=d;break}
        if(kosong>=0){I[i*4+kosong]=id;W[i*4+kosong]=W[i*4+c]*f;W[i*4+c]*=1-f}else if(f>.5)I[i*4+c]=id}}
    return b}
  const pindah=(anak,induk)=>{tokoh.updateMatrixWorld(true);bone[induk].attach(bone[anak])};
  const p0=letak('badan'),p1=letak('kepala'),tinggi=p1.y-p0.y,di=k=>p0.clone().lerp(p1,k),di_y=k=>p0.y+tinggi*k;
  /* tulang punggung: badan > perut > dada > leher > kepala */
  const bahuL=letak('lengan_L'),bahuR=letak('lengan_R');
  tambah('perut','badan',di(.2),['badan'],v=>haluskan(di_y(.05),di_y(.36),v.y));
  tambah('dada','perut',di(.5),['perut'],v=>haluskan(di_y(.38),di_y(.66),v.y));
  tambah('leher','dada',di(.86),['dada','kepala'],v=>haluskan(di_y(.8),di_y(.93),v.y)*(1-haluskan(di_y(1.0),di_y(1.12),v.y))*(Math.hypot(v.x-p1.x,v.z-p1.z)<tinggi*.3?1:0));
  pindah('kepala','leher');
  for(const [k,b] of [['L',bahuL],['R',bahuR]]){
    const pangkal=di(.72);pangkal.x+=(b.x-pangkal.x)*.35;
    tambah('bahu_'+k,'dada',pangkal,['dada'],v=>{const sisi=(v.x-p1.x)/(b.x-p1.x);return haluskan(.35,.95,sisi)*haluskan(di_y(.45),di_y(.68),v.y)});
    pindah('lengan_'+k,'bahu_'+k)}
  for(const k of ['L','R']){
    /* pergelangan tangan: dua pertiga jarak dari siku ke ujung jari */
    const siku=letak('siku_'+k),is=no('siku_'+k);let ujung=siku.clone(),jauh=0;
    for(const {I,W,P} of data)for(let i=0;i<P.length;i++){let w=0;for(let c=0;c<4;c++)if(I[i*4+c]===is)w+=W[i*4+c];if(w>.5){const d=P[i].distanceTo(siku);if(d>jauh){jauh=d;ujung=P[i].clone()}}}
    const arah=ujung.sub(siku).normalize();
    tambah('tangan_'+k,'siku_'+k,siku.clone().addScaledVector(arah,jauh*.66),['siku_'+k],v=>haluskan(jauh*.6,jauh*.72,v.clone().sub(siku).dot(arah)));
    bone['tangan_'+k].userData={arah,panjang:jauh*.34};
    /* pergelangan kaki: di atas sepatu */
    const lut=letak('lutut_'+k),dasar=0,mata=lut.clone();mata.y=dasar+(lut.y-dasar)*.3;
    tambah('kaki_'+k,'lutut_'+k,mata,['lutut_'+k],v=>1-haluskan(mata.y*.8,mata.y*1.2,v.y))}
  for(const {g_,I,W} of data){g_.setAttribute('skinIndex',new T.BufferAttribute(I,4));g_.setAttribute('skinWeight',new T.BufferAttribute(W,4))}
  const skBaru=new T.Skeleton(tulang,balik);for(const o of meshes)o.bind(skBaru,o.bindMatrix)}
tokoh.updateMatrixWorld(true);
/* diam: simpan arah induk dalam ruang dunia supaya putaran bisa ditulis pada sumbu dunia */
const rest={};for(const n in bone){const b=bone[n],p=new T.Quaternion();b.parent.getWorldQuaternion(p);rest[n]={q:b.quaternion.clone(),p,y:b.position.y}}
const lurus={};
for(const k of ['L','R']){const a=bone['lengan_'+k].getWorldPosition(new T.Vector3()),s=bone['siku_'+k].getWorldPosition(new T.Vector3());lurus[k]=new T.Quaternion().setFromUnitVectors(s.sub(a).normalize(),new T.Vector3(k==='L'?-.16:.16,-1,0).normalize())}
const E=new T.Euler(),Q=new T.Quaternion();
function pose(n,x=0,y=0,z=0,base){const b=bone[n],r=rest[n];if(!b)return;Q.setFromEuler(E.set(x,y,z));if(base)Q.multiply(base);b.quaternion.copy(r.p).invert().multiply(Q).multiply(r.p).multiply(r.q)}
for(const k of ['L','R'])pose('lengan_'+k,0,0,0,lurus[k]);
tokoh.updateMatrixWorld(true);
const box=new T.Box3().setFromObject(gltf.scene,true),H=box.max.y-box.min.y;gltf.scene.position.y-=box.min.y;
let bidik=null,dekat=0;
function ukur(){const w=stage.clientWidth,h=stage.clientHeight;R.setSize(w,h,false);cam.aspect=w/h;
  /* sisakan ruang untuk ikon di atas dan tombol di bawah */
  const miring=h<=480,atas=miring?20:min(54,h*.07),bawah=miring?62:w>=700&&h>=600?150:min(104,h*.135),tinggi=h-atas-bawah,t=Math.tan(cam.fov*PI/360);
  const yc=rebah?H*.34:H/2;
  const d=max(H*1.22*h/(2*t*tinggi),H*(rebah?1.34:.6)/2/t/cam.aspect),pxm=h/(2*t*d),tengah=(atas+h-bawah)/2;
  bidik={yc,d,w,h,lt:tengah+pxm*yc};
  cam.position.set(0,yc,d);cam.lookAt(0,yc,0);cam.setViewOffset(w,h,0,h/2-tengah,w,h);
  stage.style.setProperty('--lantai',(tengah+pxm*yc)+'px');gambarRuang(w,h,tengah+pxm*yc)}


