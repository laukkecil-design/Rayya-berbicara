/* ---------- wajah: digambar ulang di atas tekstur asli ---------- */
const wajahMat=mats.Wajah,asli=wajahMat.map.image;
const senangImg=new Image();senangImg.src='data:image/jpeg;base64,'+window.AVATAR_GLB.senang;
await Promise.all([asli,senangImg].map(i=>i.decode?i.decode().catch(()=>{}):0));
const cv=document.createElement('canvas');cv.width=697;cv.height=768;const g=cv.getContext('2d');
const wt=new T.CanvasTexture(cv);wt.flipY=false;wt.colorSpace=T.SRGBColorSpace;wt.channel=wajahMat.map.channel;wajahMat.map=wt;wajahMat.needsUpdate=true;
let lastFace='';
const alisImg=document.createElement('canvas');alisImg.width=164;alisImg.height=52;
{const c=alisImg.getContext('2d');c.drawImage(asli,111,284,164,52,0,0,164,52);const d=c.getImageData(0,0,164,52),p=d.data;
  for(let i=0;i<p.length;i+=4){const terang=(p[i]+p[i+1]+p[i+2])/3,k=max(0,min(1,(185-terang)/70));p[i]=92;p[i+1]=64;p[i+2]=54;p[i+3]=k*255}c.putImageData(d,0,0)}
const bolaMata=meshes.filter(o=>/^(Mata|BuluMata)$/.test(o.material.name));
const hati=(x,y,r,warna)=>{g.fillStyle=warna;g.beginPath();g.moveTo(x,y+r*.9);g.bezierCurveTo(x-r*1.5,y-r*.1,x-r*.9,y-r*1.3,x,y-r*.45);g.bezierCurveTo(x+r*.9,y-r*1.3,x+r*1.5,y-r*.1,x,y+r*.9);g.fill()};
const tutupKulit=(x,y,r)=>{g.save();g.translate(x,y);g.scale(1,.82);const k=g.createRadialGradient(0,0,r*.7,0,0,r);k.addColorStop(0,'#f0c6a9');k.addColorStop(1,'#f0c6a900');g.fillStyle=k;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()};
/* alis asli digeser dan diputar, jadi bentuk serta warnanya tetap sama. putar>0: pangkal turun */
const alis=(putar,naik)=>{for(const [x,a] of [[193,1],[505,-1]]){tutupKulit(x,310,100);g.save();g.translate(x,310-naik);g.rotate(putar*a);g.scale(a,1);g.drawImage(alisImg,-82,-26);g.restore()}};
/* tutup seluruh mata lama beserta bulunya, lalu beri lipatan kelopak yang lembut */
function kelopak(x){g.save();g.translate(x,446);g.scale(1,.74);const k=g.createRadialGradient(0,0,84,0,0,118);k.addColorStop(0,'#efc5a8');k.addColorStop(1,'#efc5a800');g.fillStyle=k;g.beginPath();g.arc(0,0,118,0,7);g.fill();g.restore();
  const l=g.createLinearGradient(0,400,0,480);l.addColorStop(0,'#e3ac9100');l.addColorStop(.55,'#f4ccb0aa');l.addColorStop(1,'#e8b49800');g.fillStyle=l;g.beginPath();g.ellipse(x,444,74,40,0,0,7);g.fill()}
/* a: sisi ujung luar (-1 kiri, 1 kanan); senang: melengkung ke atas */
function pejamkan(x,a,senang,tebal=21){const y=senang?470:444,c=senang?388:510;g.fillStyle='#3a1f18';g.strokeStyle='#3a1f18';g.lineCap='round';
  g.beginPath();g.moveTo(x-74,y);g.quadraticCurveTo(x,c,x+74,y);g.quadraticCurveTo(x,c+(senang?tebal*1.5:tebal*1.2),x-74,y);g.fill();
  g.lineWidth=4;g.beginPath();g.moveTo(x-74,y);g.quadraticCurveTo(x,c+(senang?tebal*.7:tebal*.6),x+74,y);g.stroke();
  for(const [dx,dy,w] of [[26,senang?6:14,8],[20,senang?22:28,6],[8,senang?32:36,5]]){g.lineWidth=w;g.beginPath();g.moveTo(x+a*(70-(w<8?12:0)),y+(w<8?(senang?-4:10):0));g.quadraticCurveTo(x+a*(78+dx*.4),y+dy*.4,x+a*(70+dx),y+(senang?dy*.3:dy)-(senang?4:0));g.stroke()}}
/* mata setengah terpejam: memakai mata asli, kelopak atasnya diturunkan */
function sayu(x,a,turun,miring,lirik){g.save();g.beginPath();g.ellipse(x,450,78,66,0,0,7);g.clip();g.drawImage(asli,x-90+lirik,385,180,130,x-90+lirik,385,180,130);
  g.fillStyle='#efc5a8';g.beginPath();g.moveTo(x-100,370);g.lineTo(x+100,370);g.lineTo(x+100,turun+miring*a);g.quadraticCurveTo(x,turun-14,x-100,turun-miring*a);g.closePath();g.fill();g.restore();
  g.strokeStyle='#3a1f18';g.lineCap='round';g.lineWidth=15;g.beginPath();g.moveTo(x-72,turun-miring*a*.75);g.quadraticCurveTo(x,turun-14,x+72,turun+miring*a*.75);g.stroke();
  g.lineWidth=7;g.beginPath();g.moveTo(x+a*68,turun+miring*.7);g.lineTo(x+a*90,turun+miring*.7-12);g.stroke()}
const BX=272,BY=606,BW=150,BH=74;
function potongBibir(img){const c=document.createElement('canvas');c.width=BW;c.height=BH;const k=c.getContext('2d');k.drawImage(img,BX,BY,BW,BH,0,0,BW,BH);const d=k.getImageData(0,0,BW,BH),px=d.data,asal_=px.slice();
  for(let y=0;y<BH;y++)for(let x=0;x<BW;x++){const i=(y*BW+x)*4,merah=asal_[i]-asal_[i+1],gelap=(asal_[i]+asal_[i+1]+asal_[i+2])/3,a=max(max(0,min(1,(merah-46)/22)),max(0,min(1,(178-gelap)/36)));
    const e=Math.hypot((x-75)/70,(y-31)/30);px[i+3]=255*a*max(0,min(1,(1.12-e)/.3))*(y>46?max(0,1-(y-46)/10):1)}
  k.putImageData(d,0,0);return c}
const bibirAsli=potongBibir(asli),bibirSenyum=potongBibir(senangImg);
const kanvasBibir=document.createElement('canvas');kanvasBibir.width=BW;kanvasBibir.height=BH+80;
function mulutImut(sprite,buka=0,lebar=1,miring=0){
  g.save();g.translate(347,636);g.scale(1,.62);const k=g.createRadialGradient(0,0,58,0,0,104);k.addColorStop(0,'#f0c8aa');k.addColorStop(1,'#f0c8aa00');g.fillStyle=k;g.beginPath();g.arc(0,0,104,0,7);g.fill();g.restore();
  g.save();g.translate(347,634);g.rotate(miring);g.scale(1.08*lebar,1.04);
  const cx=BW/2,belah=31,W=44,lengkung=x=>{const u=(x-cx)/W;return u*u<1?Math.pow(1-u*u,.62):0},tinggi=x=>buka*.7*lengkung(x),x0=-cx,y0=-belah;
  const atas=x=>y0+belah-1-tinggi(x)*.14,bawah=x=>y0+belah+1+tinggi(x);
  if(buka>1){const rongga=()=>{g.beginPath();for(let x=cx-W;x<=cx+W;x+=1)g[x===cx-W?'moveTo':'lineTo'](x0+x,atas(x));for(let x=cx+W;x>=cx-W;x-=1)g.lineTo(x0+x,bawah(x));g.closePath()};
    rongga();const gr=g.createLinearGradient(0,-4,0,buka);gr.addColorStop(0,'#4e101c');gr.addColorStop(1,'#98303f');g.fillStyle=gr;g.fill();g.save();g.clip();
    if(buka>8){g.fillStyle='#fffaf6';g.beginPath();g.ellipse(0,-buka*.12-2,31,min(10,buka*.3)+2,0,0,7);g.fill()}
    g.fillStyle='#ee7786';g.beginPath();g.ellipse(0,buka*.95+3,23,buka*.4,0,0,7);g.fill();g.restore();
    rongga();g.strokeStyle='#a9505299';g.lineWidth=2.4;g.stroke()}
  /* bibir disusun dulu di kanvas kecil selebar aslinya, baru diperbesar sekali, supaya tidak bergaris */
  const lk=kanvasBibir.getContext('2d');lk.clearRect(0,0,BW,BH+80);
  if(buka<=1)lk.drawImage(sprite,0,20);
  else for(let x=0;x<BW;x++){const t=tinggi(x+.5);lk.drawImage(sprite,x,0,1,belah,x,20-t*.14,1,belah);lk.drawImage(sprite,x,belah,1,BH-belah,x,20+belah+t,1,BH-belah)}
  g.imageSmoothingQuality='high';g.drawImage(kanvasBibir,x0,y0-20);
  g.restore()}
function wajah(mulut,pejam,ceria,rasa='',fase=0){
  const m=Math.round(mulut*8)/8,f=rasa==='pusing'?Math.round(fase*10)%12:0,key=[m,pejam,ceria,rasa,f].join();if(key===lastFace)return;lastFace=key;
  if(rasa==='jutek')pejam=false;
  const tutup=pejam&&!['jutek','ngantuk','kedipSatu'].includes(rasa)||rasa==='nikmat'||rasa==='tawa'||rasa==='pusing'||rasa==='cinta'||rasa==='sakit'||['girang','melet','gemas','bintang'].includes(rasa);
  for(const o of bolaMata)o.visible=!tutup&&!['jutek','ngantuk','kedipSatu'].includes(rasa);
  g.drawImage(ceria||['cinta','tawa','senang','nikmat','kedipSatu','semangat','girang','melet','gemas','bintang'].includes(rasa)?senangImg:asli,0,0,697,768);
  if(rasa==='tawa'||rasa==='cinta')for(const x of [175,522]){const k=g.createRadialGradient(x,540,5,x,540,85);k.addColorStop(0,'#ff6f7fb0');k.addColorStop(1,'#ff6f7f00');g.fillStyle=k;g.fillRect(x-85,455,170,170)}
  if(tutup)for(const [x,a] of [[201,-1],[495,1]]){
    kelopak(x);g.strokeStyle='#3a1f18';g.lineCap=g.lineJoin='round';
    if(rasa==='cinta')hati(x,450,62,'#e8365d'),hati(x-18,430,13,'#ffd3dc');
    else if(rasa==='bintang'){g.fillStyle='#ffc21f';g.strokeStyle='#a8620a';g.lineWidth=7;g.beginPath();for(let i=0;i<10;i++){const u=i*PI/5-PI/2,r=i%2?30:66;g[i?'lineTo':'moveTo'](x+Math.cos(u)*r,452+sin(u)*r)}g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x-14,436,10,0,7);g.fill()}
    else if(rasa==='melet'){g.lineWidth=16;g.beginPath();g.moveTo(x+a*48,420);g.lineTo(x-a*34,450);g.lineTo(x+a*48,478);g.stroke()}
    else if(rasa==='girang'||rasa==='gemas')pejamkan(x,a,true,26);
    else if(rasa==='pusing'){g.lineWidth=9;g.beginPath();for(let i=0;i<60;i++){const u=i/60*PI*5+f*.52*a,r=4+i;g[i?'lineTo':'moveTo'](x+Math.cos(u)*r,450+sin(u)*r)}g.stroke()}
    else if(rasa==='sakit'){g.lineWidth=16;g.beginPath();g.moveTo(x-a*52,418);g.lineTo(x+a*34,450);g.lineTo(x-a*52,480);g.stroke()}
    else pejamkan(x,a,ceria||rasa==='tawa'||rasa==='nikmat',rasa==='tawa'?26:21);
    if(rasa==='tawa'){g.fillStyle='#8fdcff';g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.moveTo(x+a*92,452);g.quadraticCurveTo(x+a*128,506,x+a*98,516);g.quadraticCurveTo(x+a*70,506,x+a*92,452);g.fill();g.stroke()}}
  if(rasa==='jutek'){for(const [x,a] of [[201,-1],[495,1]]){kelopak(x);sayu(x,a,442,-10,14)}
    alis(.2,-6)}
  if(rasa==='semangat')alis(.24,-8);
  if(['girang','melet','gemas','bintang'].includes(rasa))alis(-.06,16);
  if(rasa==='wow')alis(-.05,32);
  if(['girang','melet','gemas','bintang','wow'].includes(rasa))for(const x of [175,522]){const r_=rasa==='gemas'?105:80,k=g.createRadialGradient(x,540,5,x,540,r_);k.addColorStop(0,'#ff5f75b0');k.addColorStop(1,'#ff5f7500');g.fillStyle=k;g.fillRect(x-r_,540-r_,r_*2,r_*2)}
  if(rasa==='sedih')alis(-.24,4);
  if(rasa==='kaget'||rasa==='tanya')alis(-.05,30);
  if(rasa==='senang'||rasa==='nikmat'||rasa==='kedipSatu')alis(-.04,13);
  if(['senang','nikmat','kedipSatu'].includes(rasa))for(const x of [175,522]){const k=g.createRadialGradient(x,540,5,x,540,80);k.addColorStop(0,'#ff6f7f99');k.addColorStop(1,'#ff6f7f00');g.fillStyle=k;g.fillRect(x-80,460,160,160)}
  if(rasa==='kedipSatu'){kelopak(495);pejamkan(495,1,true)}
  if(rasa==='ngantuk')for(const [x,a] of [[201,-1],[495,1]]){kelopak(x);if(pejam)pejamkan(x,a,false,18);else sayu(x,a,450,6,0)}
  if(rasa==='sakit')alis(-.28,2);
  /* rona pipi selalu ada, supaya wajahnya selalu manis */
  for(const x of [172,525]){const k=g.createRadialGradient(x,538,4,x,538,70);k.addColorStop(0,'#ff6e8270');k.addColorStop(1,'#ff6e8200');g.fillStyle=k;g.fillRect(x-70,468,140,140)}
  g.save();
  const ceriaM=ceria||['cinta','tawa','senang','nikmat','kedipSatu','semangat'].includes(rasa),bibir=rasa==='sedih'||rasa==='jutek'?bibirAsli:bibirSenyum; /* wajah sehari-hari: tersenyum */
  if(rasa==='tawa')mulutImut(bibirSenyum,24+m*16,1.12);
  else if(rasa==='girang')mulutImut(bibirSenyum,28,1.2);
  else if(rasa==='bintang')mulutImut(bibirSenyum,18,1.1);
  else if(rasa==='wow')mulutImut(bibirAsli,19,.72);
  else if(rasa==='gemas')mulutImut(bibirSenyum,0,1.18);
  else if(rasa==='melet'){mulutImut(bibirSenyum,7,1.08);
    /* lidah menjulur */
    g.fillStyle='#f4798b';g.strokeStyle='#cf4f66';g.lineWidth=4;g.beginPath();g.moveTo(322,644);g.bezierCurveTo(316,716,384,718,378,642);g.quadraticCurveTo(350,656,322,644);g.fill();g.stroke();
    g.beginPath();g.moveTo(350,658);g.lineTo(350,688);g.stroke()}
  else if(rasa==='kaget')mulutImut(bibirAsli,17,.72);
  else if(rasa==='sakit')mulutImut(bibirAsli,10,.8);
  else if(rasa==='jutek')mulutImut(bibirAsli,0,.7,-.1);
  else if(rasa==='sedih'&&!m)mulutImut(bibirAsli,0,.78);
  else if(rasa==='pusing')mulutImut(bibirAsli,6,.75,.12);
  else if(rasa==='ngantuk'&&m>.3)mulutImut(bibirAsli,8+m*(klip==='kuap'?44:22),.72);
  else if(m>.06)mulutImut(bibir,5+m*24,ceriaM?1.05:.92);
  else mulutImut(bibir,0,1);
  g.restore();
  wt.needsUpdate=true}

