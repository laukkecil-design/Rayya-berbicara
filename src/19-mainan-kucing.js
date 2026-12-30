/* ---------- benda yang bisa disentuh di tiap ruangan ---------- */
const bhn=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.55,...o});
function bagian(induk,geo,warna,x,y,z){const m=new T.Mesh(geo,typeof warna==='string'?bhn(warna):warna);m.position.set(x*H,y*H,z*H);m.castShadow=true;induk.add(m);return m}
const bulatK=(w,h,d,r)=>new RoundedBoxGeometry(w*H,h*H,d*H,3,r*H),silinder=(r,t)=>new T.CylinderGeometry(r*H,r*H,t*H,16),bulatan=r=>new T.SphereGeometry(r*H,24,16);
const tepiLayar=()=>cam.position.distanceTo(titikJaga.set(0,cam.position.y,0))*Math.tan(cam.fov*PI/360)*cam.aspect;
/* kulkas kecil di dapur: ketuk untuk membuka, ketuk lagi untuk mengambil makanan */
const kulkas=new T.Group();scene.add(kulkas);let kulkasBuka=0,sudutPintu=0;
{const biru='#8fd8e8';bagian(kulkas,bulatK(.22,.42,.04,.015),biru,0,.23,-.08);for(const x of [-.105,.105])bagian(kulkas,bulatK(.02,.42,.14,.008),biru,x,.23,0);
  for(const y of [.03,.23,.43])bagian(kulkas,bulatK(.22,.02,.14,.008),biru,0,y,0);
  bagian(kulkas,bulatan(.045),'#e8303f',-.045,.285,0);bagian(kulkas,bulatan(.04),'#ffb020',.05,.28,0);bagian(kulkas,new T.ConeGeometry(.03*H,.09*H,16),'#d9963f',0,.09,0).rotation.x=PI;bagian(kulkas,bulatan(.038),'#ff8fb1',0,.15,0)}
const engsel=new T.Group();engsel.position.set(-.11*H,0,.075*H);kulkas.add(engsel);
bagian(engsel,bulatK(.22,.42,.035,.015),'#a9e6f2',.11,.23,0);bagian(engsel,bulatK(.018,.14,.025,.008),'#ffffff',.19,.25,.028);
for(const [x,y,c] of [[.06,.33,'#ff6f8a'],[.1,.28,'#ffd23f'],[.07,.14,'#7b3fe4']])bagian(engsel,bulatan(.015),c,x,y,.022);
function ketukKulkas(){if(kulkasBuka>0){const m=MAKAN[Math.random()*MAKAN.length|0];kulkasBuka=.01;makan(m);return}
  kulkasBuka=5;say('Ada apa di kulkas, ya?');nada(300,600,.25,0,'sine',.35)}
/* bola pantai di ruang tamu */
const bolaMain=new T.Group();scene.add(bolaMain);let bolaV=[0,0],bolaP=[0,0],bolaHidup=0;
{const w=['#ff5a6e','#ffd23f','#3fb6f0','#ffffff','#6fcf5a','#ff9f2e'];for(let i=0;i<6;i++)bolaMain.add(new T.Mesh(new T.SphereGeometry(.085*H,10,20,i*PI/3,PI/3),bhn(w[i],{roughness:.3})));bolaMain.children.forEach(m=>m.castShadow=true)}
function ketukBola(){bolaHidup=5;bolaV=[(random()<.5?-1:1)*H*(.3+random()*.3),H*(1.5+random()*.5)];nada(260,520,.18,0,'sine',.4);if(!aksi)mulai('tendang',1.1);ubah({senang:4});catatMisi('main')}
/* kotak kejutan di kamar */
const kotakKejutan=new T.Group();scene.add(kotakKejutan);let kejut=0;
bagian(kotakKejutan,bulatK(.17,.15,.14,.015),'#ff6f8a',0,.075,0);for(const y of [.03,.12])bagian(kotakKejutan,bulatK(.175,.018,.145,.006),'#ffd23f',0,y,0);
const badut=new T.Group();kotakKejutan.add(badut);
{for(let i=0;i<5;i++){const c=new T.Mesh(new T.TorusGeometry(.035*H,.007*H,8,24),bhn('#c9d3da',{metalness:.7}));c.rotation.x=PI/2;c.userData.ke=i;badut.add(c)}
  const kepala_=new T.Group();badut.add(kepala_);badut.userData.kepala=kepala_;bagian(kepala_,bulatan(.065),'#ffe0c2',0,0,0);for(const x of [-.022,.022])bagian(kepala_,bulatan(.01),'#2a1a14',x,.012,.06);
  bagian(kepala_,bulatan(.014),'#ff4f6d',0,-.012,.064);bagian(kepala_,new T.ConeGeometry(.045*H,.09*H,20),'#7b3fe4',0,.095,0);bagian(kepala_,bulatan(.015),'#ffd23f',0,.14,0)}
const tutupKotak=new T.Group();tutupKotak.position.set(0,.152*H,-.07*H);kotakKejutan.add(tutupKotak);bagian(tutupKotak,bulatK(.18,.028,.15,.008),'#e8536f',0,.012,.07);
function ketukKejutan(){if(kejut>0){kejut=.3;return}kejut=3.5;say('Kejutan!',1800);[392,523,659,784].forEach((f,i)=>nada(f,f*1.05,.14,i*.09,'square',.18));setTimeout(()=>{if(!anime('kaget'))tawa(5,640)},450);hambur(['🎉','✨','⭐'],10,'kepala',.2);ubah({senang:4})}
/* ayunan di taman */
const ayunan=new T.Group();ayunan.visible=false;scene.add(ayunan);const ayunGerak=new T.Group();ayunan.add(ayunGerak);const PUNCAK=1.22;
for(const x of [-.34,.34]){const t=bagian(ayunan,silinder(.022,1.28),'#e8735a',x,.62,-.14);t.rotation.z=x<0?-.05:.05}
bagian(ayunan,silinder(.026,.78),'#e8735a',0,PUNCAK+.02,-.1).rotation.z=PI/2;
ayunGerak.position.set(0,PUNCAK*H,0);
for(const x of [-.19,.19])bagian(ayunGerak,silinder(.008,PUNCAK-.27),'#d9c29a',x,-(PUNCAK-.27)/2,-.03);
bagian(ayunGerak,bulatK(.44,.045,.17,.015),'#b0754a',0,-(PUNCAK-.255),-.02);
function naikAyunan(){if(!bangun())return;audio();if(aksi==='ayunan'){aksi=null;return}mulai('ayunan',12);say('Wiii! Ayun yang tinggi!');if(!anime('tawa'))suku(520,900,1500,.5,0,.4);ubah({senang:8,energi:-.4});catatMisi('main')}
const MAINAN=[{o:kulkas,ruang:'dapur',sisi:1,tinggi:.23,ketuk:ketukKulkas},{o:bolaMain,ruang:'main',sisi:1,tinggi:0,ketuk:ketukBola},{o:kotakKejutan,ruang:'kamar',sisi:1,tinggi:.12,ketuk:ketukKejutan}];
function gerakMainan(t,dt){
  const ada=!rebah&&!tidur&&!main,setengah=tepiLayar(),tepi_=min(H*.34,setengah-H*.12);
  for(const m of MAINAN)m.o.visible=ada&&ruang===m.ruang&&aksi!=='makan';
  kulkas.position.set(tepi_,0,H*.02);kulkas.rotation.y=-.3;kulkasBuka=max(0,kulkasBuka-dt);sudutPintu+=((kulkasBuka>0?-1.9:0)-sudutPintu)*min(1,dt*7);engsel.rotation.y=sudutPintu;
  if(bolaHidup>0){bolaHidup-=dt;bolaV[1]-=H*4.2*dt;bolaP[0]+=bolaV[0]*dt;bolaP[1]+=bolaV[1]*dt;const batas=setengah-H*.1;
    if(bolaP[1]<0){bolaP[1]=0;if(abs(bolaV[1])>H*.3){nada(220,150,.09,0,'sine',.25);bolaV[1]=-bolaV[1]*.72}else bolaV[1]=0;bolaV[0]*=.85}
    const x=tepi_+bolaP[0];if(x>batas||x<-batas){bolaV[0]=-bolaV[0];bolaP[0]=max(-batas,min(batas,x))-tepi_}
    bolaMain.rotation.z-=bolaV[0]*dt/(H*.085)}
  else bolaP[0]+=(0-bolaP[0])*min(1,dt*3);
  bolaMain.position.set(tepi_+bolaP[0],H*.085+bolaP[1],H*.16);
  kotakKejutan.position.set(tepi_,0,H*.08);kotakKejutan.rotation.y=-.25;kejut=max(0,kejut-dt);
  const keluar=kejut>0?min(1,(3.5-kejut)*5)*min(1,kejut*3):0,pantul=keluar*(1+.16*sin((3.5-kejut)*16)*Math.exp(-(3.5-kejut)*2));
  badut.visible=keluar>.02;tutupKotak.rotation.x=-2.2*min(1,keluar*2);
  badut.children.forEach(c=>{if(c.userData.ke!==undefined)c.position.y=H*(.13+c.userData.ke*.035*pantul)});badut.userData.kepala.position.y=H*(.13+.23*pantul);badut.userData.kepala.rotation.z=sin(t*9)*.18*keluar;
  /* ayunan: Rayya duduk di papan, lalu berayun */
  ayunan.visible=ruang==='taman'&&ada;const duduk=aksi==='ayunan'&&ayunan.visible;
  const sudut=duduk?sin(tAksi*2.4)*.2*min(1,tAksi/1.5)*min(1,(dAksi-tAksi)/1.2):sin(t*1.1)*.03;ayunGerak.rotation.z=sudut;
  if(duduk){tokoh.updateMatrixWorld(true);const pinggul=bone.paha_L.getWorldPosition(new T.Vector3()).y-tokoh.position.y,kursi=H*.3;
    tokoh.position.set(0,kursi-pinggul+H*.01,0);const pusat=new T.Vector3(0,PUNCAK*H,0),qa_=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),sudut);
    tokoh.position.sub(pusat).applyQuaternion(qa_).add(pusat);tokoh.rotation.set(0,0,sudut);tokoh.updateMatrixWorld(true);
    for(const [k,x] of [['L',-.19],['R',.19]]){const titik=new T.Vector3(x*H,(-(PUNCAK-.27)+.2)*H,0).applyQuaternion(qa_).add(pusat);raih(k,titik,min(1,tAksi*2.5))}
    if(kulitTangan.morphTargetInfluences)kulitTangan.morphTargetInfluences[0]=1}
  else if(aksi!=='makan'&&kulitTangan.morphTargetInfluences)kulitTangan.morphTargetInfluences[0]=0}
const kenaMainan=e=>{const r=R.domElement.getBoundingClientRect();for(const m of MAINAN){if(!m.o.visible)continue;const v=m.o.position.clone();v.y+=m.tinggi*H;v.project(cam);
  if(Math.hypot(e.clientX-r.left-(v.x+1)/2*r.width,e.clientY-r.top-(1-v.y)/2*r.height)<Math.max(46,r.height*.07)){m.ketuk();return true}}return false};
const lalu_=new Map();let tandaGerak='',lebur=0;const posLalu=new T.Vector3(),putarLalu=new T.Quaternion();let rebahLalu=false;
function haluskan(dt){const tanda=(aksi||'')+'|'+(klip||'')+'|'+(bobot>0);
  if(tanda!==tandaGerak){tandaGerak=tanda;lebur=.45}
  /* sesaat setelah gerakan berganti dileburkan pelan, sesudahnya hanya disaring tipis */
  lebur=max(0,lebur-dt);const laju=lebur>0?7+(1-lebur/.45)*17:28,a=1-Math.exp(-laju*min(.05,dt)),lompat_=rebah!==rebahLalu||!lalu_.size;rebahLalu=rebah;
  for(const n in bone){const b=bone[n];let q=lalu_.get(n);if(!q){lalu_.set(n,b.quaternion.clone());continue}if(lompat_)q.copy(b.quaternion);else{q.slerp(b.quaternion,a);b.quaternion.copy(q)}}
  if(lompat_||aksi==='ciluk'){posLalu.copy(tokoh.position);putarLalu.copy(tokoh.quaternion)}else{posLalu.lerp(tokoh.position,a);putarLalu.slerp(tokoh.quaternion,a);tokoh.position.copy(posLalu);tokoh.quaternion.copy(putarLalu)}}
R.setAnimationLoop(now=>{pantauMutu(now);urusIringan();
  const dt=min(.05,(now-lalu)/1000);lalu=now;const t=now/1000;
  if(aksi){tAksi+=dt;if(tAksi>=dAksi){if(aksi==='mandi'){busa.clear();rupaSementara('jubah');clearTimeout(tJubah);tJubah=setTimeout(()=>{if(!tidur)rupa(bajuKini())},15000);ubah({bersih:100,senang:4});say('Sudah bersih!');catatMisi('mandi');hambur(['✨','🫧'],12,'badan',.1)}aksi=null}}
  if(main)main.tick(now,dt);
  if(aksi==='mandi')tahapMandi(tAksi/dAksi);
  const p=aksi?tAksi/dAksi:0,e=aksi?halus(min(1,tAksi*3.5,(dAksi-tAksi)*3.5)):0;
  const napas=sin(t*2.1),geser=sin(t*.8)+sin(t*.37)*.5;
  const q={z:0,dx:napas*.012,dy:0,dz:0,gy:0,gz:0,kx:napas*.012+sin(t*.53)*.025,ky:sin(t*.43)*.09+sin(t*.17)*.06,kz:-geser*.022,bx:napas*.014,by:sin(t*.31)*.04,bz:geser*.022,
    x:geser*.008*H,y:napas*.0015*H,ry:0,
    aLx:sin(t*.9)*.03,aLz:-.03-napas*.018,aRx:-sin(t*.9)*.03,aRz:.03+napas*.018,
    sLx:-.16-napas*.03,sLz:0,sRx:-.16-napas*.03,sRz:0,
    pLx:0,pLz:-geser*.012,pRx:0,pRz:-geser*.012,lL:0,lR:0};
  let m=0,pejam=false,ceria=false,rasa='',putar=0;
  /* kepala mengikuti jari */
  const lihatJari=now<tatap.sampai;lx+=((lihatJari?tatap.x:0)-lx)*min(1,dt*6);ly+=((lihatJari?tatap.y:0)-ly)*min(1,dt*6);
  q.ky+=lx*.38;q.kx+=ly*.16;q.by+=lx*.1;
  kedip-=dt;if(kedip<0){pejam=true;if(kedip<-.12)kedip=random()<.2?.18:2+random()*3}
  if(!aksi&&!tidur&&!dengar&&!amp){
    if(iseng){tIseng+=dt;const w=lonceng(tIseng/2.2),g=halus(min(1,w*1.6));
      if(iseng===1){q.ky+=sin(tIseng*2.6)*.4*g}
      if(iseng===2){q.kz+=.2*g;q.bz-=.04*g}
      if(iseng===3){q.aLx+=sin(t*4)*.35*g;q.aRx-=sin(t*4)*.35*g;q.by+=sin(t*4)*.09*g}
      if(iseng===4){q.y+=.022*H*g;q.kx-=.12*g;q.aLz-=.25*g;q.aRz+=.25*g}
      if(tIseng>2.2){iseng=null;jeda=2.5+random()*4}}
    else if((jeda-=dt)<0){iseng=1+(random()*4|0);tIseng=0}}else iseng=null;
  if(dengar){q.kz=.15;q.bx=.06;q.aRz=.25;q.aRx=-.55;q.sRx=-1.9}
  if(amp){mulut+=(amp()-mulut)*min(1,dt*22);m=mulut;q.kx+=sin(t*7)*.035-m*.05;q.kz+=sin(t*3.1)*.05;q.aLx+=sin(t*5)*.14;q.aRx+=sin(t*5+2)*.14;q.sLx-=.25+sin(t*5-.7)*.2;q.sRx-=.25+sin(t*5+1.3)*.2;q.y+=m*.006*H}else mulut=0;
  if(aksi==='elus'){rasa=tAksi>.5?'cinta':'';pejam=ceria=true;q.kz=sin(t*3.2)*.2*e;q.kx=(.1+sin(t*6.4)*.03)*e;q.bz=sin(t*3.2-.7)*.07*e;q.x=sin(t*3.2)*.012*H*e;
    q.aLx=q.aRx=.35*e;q.aLz=.12*e;q.aRz=-.12*e;q.y+=.008*H*e}
  if(aksi==='gaya'){ceria=true;const u=tAksi,k=halus(max(0,min(1,(u-1.35)/.45,(dAksi-u)*3)));
    q.ry=halus(min(1,u/1.4))*PI*2;const buka_=lonceng(u/1.5);q.aRz=.9*buka_;q.aLz=-.9*buka_;
    const g_=gayaKhas,h=k>.3;
    if(g_==='hormat_putri'){q.aRz+=.75*k;q.aLz-=.75*k;q.lL=.3*k;q.pLx=-.14*k;q.kz=.2*k;q.kx=.08*k;q.bz=-.07*k;rasa=h?'senang':''}
    else if(g_==='pipi'){q.aLx=q.aRx=-.85*k;q.aLz+=.16*k;q.aRz-=.16*k;q.sLx=-2.1*k;q.sRx=-2.1*k;q.sLz=.45*k;q.sRz=-.45*k;q.kz=-.22*k;q.bz=.08*k;q.x=sin(u*4)*.012*H*k;rasa=h?'gemas':''}
    else if(g_==='lompat'){const l=abs(sin(u*7.5));q.y+=l*.07*H*k;q.aLx=q.aRx=-.9*k;q.sLx=-1.7*k;q.sRx=-1.7*k;q.lL=q.lR=(1-l)*.3*k;q.kz=sin(u*3.7)*.14*k;rasa=h?'girang':''}
    else if(g_==='aum'){const g2=sin(u*14);q.aLz-=(1.15+g2*.12)*k;q.aRz+=(1.15-g2*.12)*k;q.sLz=-1.3*k;q.sRz=1.3*k;q.bx=.12*k;q.x=sin(u*5)*.02*H*k;q.bz=sin(u*5)*.1*k;rasa=h?'wow':''}
    else if(g_==='cakar'){const g2=sin(u*9);q.aLx=(-.7-g2*.25)*k;q.aRx=(-.7+g2*.25)*k;q.sLx=-1.6*k;q.sRx=-1.6*k;q.kz=sin(u*4.5)*.2*k;q.bz=-sin(u*4.5)*.08*k;rasa=h?'gemas':''}
    else if(g_==='terbang'){const g2=sin(u*13);q.aLz-=(.9+g2*.45)*k;q.aRz+=(.9+g2*.45)*k;q.y+=(.035+sin(u*6.5)*.012)*H*k;q.x=sin(u*3)*.03*H*k;q.bz=sin(u*3)*.1*k;rasa=h?'senang':''}
    else if(g_==='hormat'){q.aRz+=1.5*k;q.sRz=2.15*k;q.sRx=-.3*k;q.kz=-.04*k;q.aLz+=.03*k;rasa=h?'semangat':''}
    else{q.aRz+=2.3*k;q.sRz=(.4+sin(u*11)*.4)*k;q.aLz-=.35*k;q.bz=.1*k;q.kz=-.14*k;q.y+=abs(sin(u*6))*.01*H*k;rasa=h?'girang':''}}
  if(aksi==='lambai'){ceria=true;q.aRz=2.45*e;q.sRx=0;q.sRz=(.45+sin(t*10)*.45)*e;q.kz=-.1*e;q.bz=.06*e;q.aLz=-.12*e;q.y+=abs(sin(t*5))*.008*H*e}
  if(aksi==='geli'){rasa='tawa';ceria=true;
    /* denyut tawa membulat dan goyangan bergelombang: pinggul, lalu dada, kepala, lengan */
    const f=tAksi*8.5,ha=Math.pow(.5+.5*sin(f),2),g1=sin(tAksi*4.6),g2=sin(tAksi*4.6-.9),g3=sin(tAksi*4.6-1.8),g4=sin(tAksi*4.6-2.6),l1=sin(tAksi*3.1),l2=sin(tAksi*3.1-1.1);
    if(true){ /* cekikikan */
      q.x=g1*.028*H*e;q.gz=g1*.12*e;q.bz=-g2*.13*e;q.dz=-g3*.14*e;q.kz=g4*.22*e;q.gy=l1*.18*e;q.dy=-l2*.3*e;q.ky+=-l2*.2*e;q.ry=l1*.22*e;
      q.bx=(.08+ha*.1)*e;q.dx=(.05+ha*.12)*e;q.kx=(.12-ha*.14)*e;
      q.aLx=(-.85-g3*.14)*e;q.aRx=(-.85+g3*.14)*e;q.aLz=(.16+g2*.14-ha*.1)*e;q.aRz=(-.16+g2*.14+ha*.1)*e;q.sLx=(-2+ha*.3+g4*.15)*e;q.sRx=(-2+ha*.3-g4*.15)*e;q.sLz=(.42+g4*.12)*e;q.sRz=(-.42+g4*.12)*e;
      q.lL=(.22+max(0,g1)*.42)*e;q.lR=(.22+max(0,-g1)*.42)*e;q.pLx=-q.lL*.45;q.pRx=-q.lR*.45;q.pLz=g1*.07*e;q.pRz=g1*.07*e;m=(.3+ha*.45)*e}
    else if(gelak===2){ /* terpingkal: membungkuk lalu mendongak */
      const s1=sin(tAksi*3.6),s2=sin(tAksi*3.6-.7),s3=sin(tAksi*3.6-1.4);
      q.bx=(.16+s1*.3+ha*.07)*e;q.dx=(.1+s2*.32+ha*.09)*e;q.kx=(-.05+s3*.3-ha*.1)*e;q.gz=l1*.14*e;q.bz=-l2*.14*e;q.dz=-sin(tAksi*3.1-2)*.15*e;q.kz=sin(tAksi*3.1-2.6)*.24*e;q.x=l1*.045*H*e;q.ry=l2*.35*e;q.dy=l1*.2*e;
      q.aLx=(-.45+s2*.28)*e;q.aRx=(-.45-s2*.1+s3*.18)*e;q.aLz=(.2-max(0,-s2)*.9)*e;q.aRz=(-.3+l2*.14)*e;q.sLx=(-1.35+s3*.45+ha*.15)*e;q.sRx=(-1.45+ha*.25)*e;q.sLz=(.45+s3*.2)*e;q.sRz=(-.6+l1*.15)*e;
      const ki=halus(max(0,l1)),ka=halus(max(0,-l1));q.pLx=-(.12+ki*.85)*e;q.pRx=-(.12+ka*.85)*e;q.lL=(.25+ki*1.25)*e;q.lR=(.25+ka*1.25)*e;q.y+=ha*.012*H*e;m=(.55+ha*.45)*e}
    else{ /* jatuh terduduk, berguling ke kiri kanan, kaki mengayuh */
      const jatuh=halus(max(0,min(1,(tAksi-.3)/.55)))*e,ka1=sin(tAksi*7),ka2=sin(tAksi*7-1.3);
      q.y+=(lonceng(tAksi/.45)*.07-jatuh*.27)*H;q.pLx=(-1.4+ka1*.4)*jatuh;q.pRx=(-1.4-ka1*.4)*jatuh;q.pLz=(-.24+l1*.1)*jatuh;q.pRz=(.24+l1*.1)*jatuh;q.lL=(.6-ka2*.55)*jatuh;q.lR=(.6+ka2*.55)*jatuh;
      q.bx=(-.14+sin(tAksi*3.6)*.13+ha*.06)*e;q.dx=(-.1+sin(tAksi*3.6-.8)*.17+ha*.08)*e;q.kx=(-.16+sin(tAksi*3.6-1.7)*.2)*e;q.bz=l1*.2*e;q.dz=sin(tAksi*3.1-.8)*.18*e;q.kz=sin(tAksi*3.1-1.8)*.26*e;q.gz=-l1*.08*e;q.ry=l2*.4*e;q.x=l1*.04*H*e;
      q.aLz=(-.95+sin(tAksi*5)*.45)*e;q.aRz=(.95+sin(tAksi*5-1.6)*.45)*e;q.aLx=(-.35+Math.cos(tAksi*5)*.35)*e;q.aRx=(-.35+Math.cos(tAksi*5-1.6)*.35)*e;q.sLx=(-.75+sin(tAksi*5-1)*.45)*e;q.sRx=(-.75+sin(tAksi*5-2.6)*.45)*e;m=(.65+ha*.35)*e}}
  if(aksi==='pusing'){rasa='pusing';const u=tAksi*5.5;q.kz=sin(u)*.3*e;q.kx=Math.cos(u)*.18*e;q.bz=sin(u-.6)*.17*e;q.bx=Math.cos(u-.6)*.1*e;q.x=sin(u-1)*.05*H*e;q.ry=sin(u*.5)*.25*e;
    q.aLz=-(.55+sin(u)*.3)*e;q.aRz=(.55-sin(u)*.3)*e;q.sLx=q.sRx=-.3*e;q.pLz=sin(u-1.4)*.08*e;q.pRz=q.pLz;
    if(random()<dt*7)hambur(['⭐','💫'],1,'kepala',.16)}
  if(aksi==='cubitKiri'||aksi==='cubitKanan'){const a=aksi==='cubitKiri'?1:-1;m=0;
    if(tAksi<.55){rasa='kaget';const sisi=a>0?'L':'R';q.kz=a*.24*e;q.ky=a*.3*e;q['a'+sisi+'x']=-1.05*e;q['a'+sisi+'z']=.18*a*e;q['s'+sisi+'x']=-2.05*e;q.y+=lonceng(tAksi/.4)*.04*H}
    else{ /* jutek: sedekap, buang muka, kaki mengetuk */
      rasa='jutek';q.aLx=-.62*e;q.aRx=-.5*e;q.aLz=.26*e;q.aRz=-.26*e;q.sLx=-1.3*e;q.sRx=-1.55*e;q.sLz=1.15*e;q.sRz=-1.15*e;
      q.ry=a*.55*e;q.ky=a*.28*e;q.kx=-.17*e;q.kz=a*.08*e;q.bx=-.07*e;q.pRx=-.2*e;q.lR=(.12+max(0,sin(tAksi*13))*.35)*e;q.pLz=-.05*e}}
  if(aksi==='aduhKaki'){rasa=tAksi<.3?'kaget':'sakit';
    /* angkat satu kaki, pegang, lalu melompat-lompat */
    const lom=abs(sin(tAksi*9));q.pRx=-1.05*e;q.lR=1.7*e;q.bx=.3*e;q.bz=-.1*e;q.kx=.12*e;q.aRx=-.75*e;q.aRz=-.05*e;q.sRx=-.5*e;q.aLz=(-1-sin(tAksi*9)*.3)*e;q.sLx=-.4*e;q.y+=(lom*.045-.02)*H*e;q.ry=sin(tAksi*4)*.3*e}
  if(aksi==='silat_putar')putar=halus(max(0,min(1,(tAksi-.7)/1.1)))*PI*2;
  if(aksi==='silat_pamungkas')putar=halus(max(0,min(1,(tAksi-4.25)/.75)))*PI*2;
  if(aksi&&aksi.startsWith('silat_')){ceria=false;m=(tAksi%1<.25)?.35:0;geraSilat(q)}
  if(aksi==='tendang'){ceria=true;const ay=lonceng((p-.18)/.34),ay2=lonceng((p-.25)/.5);q.pRx=(.55*lonceng(p/.3)-1.15*ay2)*e;q.lR=1.1*lonceng(p/.34)*e;q.bx=-.1*ay2;q.aLx=-.7*ay2;q.aRx=.6*ay2;q.aLz=-.35*e;q.aRz=.35*e;q.kx=.1*e}
  if(aksi==='lompat'){ceria=true;
    /* jongkok dulu, melompat, lalu mendarat lentur */
    const jongkok=max(lonceng(p/.24),lonceng((p-.72)/.28)),udara=lonceng((p-.2)/.55);
    q.y+=udara*H*.13-jongkok*H*.035;q.lL=q.lR=jongkok*.75+udara*.3;q.pLx=q.pRx=-q.lL*.5;q.bx=jongkok*.22-udara*.08;
    q.aLz=-1.5*udara;q.aRz=1.5*udara;q.aLx=q.aRx=jongkok*.45;q.kx=jongkok*.12-udara*.14;m=.55*udara}
  if(aksi==='makan'&&tAksi>.6){ceria=tAksi>1.8;q.kx+=sin(t*9)*.035;q.kz+=sin(t*4.5)*.06;q.aRx=-.7*e;q.sRx=-2*e;q.aRz=-.05}
  else if(aksi==='makan'){q.kx=-.08;q.aRx=-.7*e;q.sRx=-2*e}
  if(aksi==='geleng'){q.ky=sin(t*11)*.45*e;q.by=sin(t*11-.9)*.08*e}
  if(aksi==='ciluk'&&(tAksi<1.3||tAksi>3.6&&tAksi<4.2)){const u=sin(tAksi*17);q.pLx=u*.75;q.pRx=-u*.75;q.lL=max(0,u)*.9;q.lR=max(0,-u)*.9;q.aLx=-u*.8;q.aRx=u*.8;q.sLx=q.sRx=-.9}
  if(aksi==='ayunan'){ceria=true;const u=sin(tAksi*2.4+.6);q.pLx=q.pRx=-1.4;q.pLz=-.06;q.pRz=.06;q.lL=1.15-u*.45;q.lR=1.15+u*.1}
  if(aksi==='mandi'){ceria=true;pejam=true;q.aLx=q.aRx=-.9*e;q.aLz=.3*e;q.aRz=-.3*e;q.sLx=(-1.5+sin(t*8)*.45)*e;q.sRx=(-1.5-sin(t*8)*.45)*e;q.kz=sin(t*3.5)*.13;q.by=sin(t*4)*.12*e;q.bz=sin(t*3.5-.6)*.05}
  if(aksi==='joget'){ceria=true;
    /* irama dua ketuk; tiap bagian tubuh tertinggal sedikit dari bagian di bawahnya */
    const b=tAksi*PI*1.7,g_=gaya(),o=d=>sin(b-d),k2=d=>sin(b*2-d),o2=d=>sin(b*.5-d),pantul=.5-.5*Math.cos(b*2);
    if(g_===0){ /* lompat kelinci: tangan seperti kaki depan, melompat kecil ke kiri dan kanan */
      const lompat=Math.pow(abs(sin(b)),.8),darat=1-lompat,kiri=sin(b*.5);
      q.aLx=(-.55-lompat*.18)*e;q.aRx=q.aLx;q.aLz=.16*e;q.aRz=-.16*e;q.sLx=(-2.05+o(.9)*.14)*e;q.sRx=(-2.05-o(.9)*.14)*e;q.sLz=.3*e;q.sRz=-.3*e;
      q.y+=(lompat*.075-darat*.022)*H*e;q.x=kiri*.075*H*e;q.lL=q.lR=(darat*.55+.1)*e;q.pLx=q.pRx=-q.lL*.5;q.gz=kiri*.08*e;q.bz=-kiri*.07*e;q.dz=-o2(.6)*.09*e;q.kz=o2(1.2)*.24*e;q.ky=o2(.5)*.2*e;q.dx=(darat*.14-.05)*e;q.kx=(darat*.14-.07)*e}
    else if(g_===1){ /* goyang pinggul */
      q.x=o(0)*.065*H*e;q.gz=o(.2)*.2*e;q.gy=o2(0)*.22*e;q.bz=-o(.5)*.16*e;q.dz=-o(1.1)*.17*e;q.kz=o(1.8)*.2*e;q.dy=-o2(.7)*.34*e;q.ky=o2(1.4)*.28*e;q.ry=o2(0)*.24*e;q.dx=k2(1)*.06*e;q.kx=k2(1.8)*.09*e;
      q.aLx=(-.6+o(1.4)*.4)*e;q.aRx=(-.6-o(1.4)*.4)*e;q.aLz=(-.3+o(1.9)*.28)*e;q.aRz=(.3+o(1.9)*.28)*e;q.sLx=(-1.25+o(2.3)*.4)*e;q.sRx=(-1.25-o(2.3)*.4)*e;q.sLz=o(2.8)*.25*e;q.sRz=o(2.8)*.25*e;
      q.pLz=o(0)*.11*e;q.pRz=o(0)*.11*e;q.lL=(.16+max(0,o(.3))*.5)*e;q.lR=(.16+max(0,-o(.3))*.5)*e;q.pLx=-q.lL*.45;q.pRx=-q.lR*.45}
    else if(g_===2){ /* gelombang tangan: merambat dari satu ujung ke ujung lain */
      q.aLz=(-1.3-o(0)*.38)*e;q.sLz=-o(.9)*.75*e;q.dz=o(1.8)*.15*e;q.kz=o(2.4)*.14*e;q.aRz=(1.3+o(2.9)*.38)*e;q.sRz=o(3.8)*.75*e;q.sLx=q.sRx=-.12*e;q.aLx=-o(.4)*.18*e;q.aRx=-o(3.3)*.18*e;
      q.bz=o(1.2)*.09*e;q.gz=-o(1.2)*.1*e;q.x=o2(.3)*.05*H*e;q.ky=-o2(1)*.35*e;q.by=o2(.5)*.22*e;q.ry=o2(0)*.3*e;q.lL=(.2+pantul*.22)*e;q.lR=q.lL;q.pLx=q.pRx=-q.lL*.5;q.pLz=-.08*e;q.pRz=.08*e}
    else if(g_===3){ /* putar sambil mengayun tangan */
      putar=halus(min(1,(tAksi%2.8)/2.7))*PI*4;q.aLz=(-2.15-o(0)*.35)*e;q.aRz=(2.15-o(.8)*.35)*e;q.aLx=o(1.2)*.3*e;q.aRx=-o(1.2)*.3*e;q.sLz=(-.55-o(1.5)*.4)*e;q.sRz=(.55-o(2.3)*.4)*e;
      q.bz=o(0)*.1*e;q.dz=o(.7)*.14*e;q.kz=o(1.4)*.18*e;q.dx=-.1*e;q.kx=-.12*e;q.lL=(.18+pantul*.3)*e;q.lR=q.lL;q.pLx=q.pRx=-q.lL*.5;m=.4*e}
    else{ /* dab bergantian, masuk dan keluar dengan ayunan */
      const d=Math.tanh(sin(tAksi*PI*1.25)*3.2),kn=(1+d)/2,kr=1-kn,c=(a,z)=>a*kr+z*kn,ay=o(0)*.06;
      q.aRz=c(.2,2.05)*e+ay;q.sRx=c(-1.2,0)*e;q.aRx=c(-1.45,0)*e;q.sRz=c(-1.3,0)*e;
      q.aLz=c(-2.05,-.2)*e+ay;q.sLx=c(0,-1.2)*e;q.aLx=c(0,-1.45)*e;q.sLz=c(0,1.3)*e;
      q.kx=(.32+k2(.8)*.06)*e*abs(d);q.ky=-d*.45*e;q.kz=d*.22*e;q.dz=-d*.14*e;q.bz=-d*.07*e;q.gz=d*.12*e;q.x=-d*.035*H*e;q.pLz=-.17*e;q.pRz=.17*e;q.lL=(.14+pantul*.18+max(0,d)*.25)*e;q.lR=(.14+pantul*.18+max(0,-d)*.25)*e;q.pLx=-q.lL*.45;q.pRx=-q.lR*.45}}
  if(tidur){pejam=true;ceria=false;m=0;for(const k in q)q[k]=0;q.kx=sin(t*1.3)*.025;q.kz=rebah?0:.12;q.aLz=-.02;q.aRz=.02;
    ubah.z=(ubah.z||0)+dt;if(ubah.z>1){ubah.z=0;ubah({energi:2}); /* tidur sampai segar kira-kira setengah menit */terbang('💤',stage.clientWidth*.22,stage.clientHeight*.4,stage.clientWidth*.34,stage.clientHeight*.2,1600)}}
  if(gaya()!==gayaLalu){gayaLalu=gaya();if(gayaLalu>=0){say(GAYA[gayaLalu][0]);hambur([GAYA[gayaLalu][1],'🎵'],6,'kepala',.1);if(gayaLalu===0)for(let i=0;i<4;i++)nada(420,820,.12,i*.3,'sine',.3)}}
  /* pegas: tiap sendi mengejar sasaran dengan kecepatan sendiri (pinggul dulu, lalu dada, kepala, siku) */
  if(rebah!==pegasRebah){pegasRebah=rebah;for(const k in q){posP[k]=q[k];vel[k]=0}}
  for(let n=0,h_=dt/3;n<3;n++)for(const k in q){if(!(k in posP)){posP[k]=q[k];vel[k]=0}
    const w=LAJU[k]||(k[0]==='s'?15:k[0]==='a'?18:k[0]==='k'?13:k[0]==='b'?16:21);
    const lentur=aksi==='geli'||aksi==='joget',silat_=(aksi||'').startsWith('silat_'),w2=lentur?w*.85:silat_?w*1.3:w;vel[k]+=(w2*w2*(q[k]-posP[k])-2*(lentur?.62:.82)*w2*vel[k])*h_;posP[k]+=vel[k]*h_}
  for(const k in q)q[k]=posP[k];
  pose('leher',q.kx*.4,q.ky*.4,q.kz*.4);pose('kepala',q.kx*.6,q.ky*.6,q.kz*.6);pose('badan',q.bx*.2,q.by*.2,q.bz*.2);pose('perut',q.bx*.34+q.dx*.35,q.by*.3+q.dy*.35,q.bz*.34+q.dz*.35);pose('dada',q.bx*.46+q.dx*.65,q.by*.5+q.dy*.65,q.bz*.46+q.dz*.65);pose('pinggul',0,q.gy,q.gz);
  const jepit=(x,b)=>max(-b,min(b,x));
  for(const k of ['L','R'])if(abs(q['s'+k+'z'])<.4)q['s'+k+'x']=min(q['s'+k+'x'],-.24);
  for(const k of ['L','R']){const az=q['a'+k+'z'],ax=q['a'+k+'x'],arahSisi=k==='L'?-1:1;
    /* bahu ikut terangkat bila lengan diangkat, sisa putaran diteruskan ke lengan */
    const bz=jepit(az*.2,.42),bx=jepit(ax*.12,.2);pose('bahu_'+k,bx,-arahSisi*max(0,-ax-.7)*.3,bz);
    pose('lengan_'+k,ax-bx,0,az-bz,lurus[k]);pose('siku_'+k,q['s'+k+'x'],0,q['s'+k+'z']);
    /* pergelangan tangan tertinggal mengikuti ayunan */
    pose('tangan_'+k,jepit(-((vel['s'+k+'x']||0)*.07+(vel['a'+k+'x']||0)*.04),.6)+sin(t*1.7+arahSisi)*.04,0,jepit(-((vel['s'+k+'z']||0)*.07+(vel['a'+k+'z']||0)*.05),.6)+arahSisi*.05);
    pose('paha_'+k,q['p'+k+'x'],0,q['p'+k+'z']);pose('lutut_'+k,q['l'+k]);
    /* telapak tetap sejajar lantai saat menapak; saat terangkat, ujung kaki menjulur */
    const angkat=min(1,max(0,abs(q['p'+k+'x'])-.6)+max(0,abs(q['p'+k+'z'])-.5));
    pose('kaki_'+k,jepit(-(q['p'+k+'x']+q['l'+k])*(1-angkat)+.45*angkat,.9),0,jepit(-q['p'+k+'z']*(1-angkat),.5))}
  if(rebah){tokoh.position.set(H*.52,H*.36,0);tokoh.rotation.set(0,0,PI/2);selimut.scale.z=1+sin(t*1.3)*.08}else{tokoh.position.set(q.x,0,q.z);tokoh.rotation.set(0,q.ry+putar,0);
    const duduk=false;let tapakY=q.y;
    if(!duduk){tokoh.updateMatrixWorld(true);let rendah=1e9;for(const [b,p] of tapak)rendah=min(rendah,vP.copy(p).applyMatrix4(b.matrixWorld).y);tapakY=-rendah+max(0,q.y)}
    lantaiHalus+=(tapakY-lantaiHalus)*min(1,dt*30);tokoh.position.y=lantaiHalus;if(putarTopi)putarTopi.rotation.y=t*9;}
  air.visible=aksi==='mandi'&&tAksi>dAksi*.6; /* pancuran menyala saat membilas */if(air.visible)for(const d of air.children){const u=d.userData,k=(u.f+t*1.6)%1;d.position.set(H*(.12+u.x*(.1+k*.28)),H*(1.07-k*.68),H*(-.08+k*(.1+u.z*.2)))}
  for(const o of busa.children){const u=o.userData;o.position.set(u.x+sin(t*3+u.f)*.02,u.y+((t*.12+u.f*.1)%.14),u.z);o.scale.setScalar(u.r*min(1,tAksi*2)*min(1,(1-p)*(aksi==='mandi'?2.8:4)))}
  jambul.visible=aksi==='mandi'&&tAksi>.4;
  if(bak.visible){bebek.position.y=H*(.435+sin(t*2.2)*.008);bebek.rotation.z=sin(t*1.7)*.07}
  if(ranjang.visible){lipatan.scale.z=selimut.scale.z;kerlip.forEach((k_,i)=>k_.material.opacity=.55+.45*sin(t*1.6+i*1.9))}
  if(bidik){const mauDekat=rebah||main?0:/^(makan|elus|cubit|geleng)/.test(aksi||'')?1:/^(silat|joget|lompat|tendang|aduh|ayunan|gaya)/.test(aksi||'')?-.34:dengar?.3:0;
    dekat+=(mauDekat-dekat)*min(1,dt*3.5);const fy=bidik.yc+max(0,dekat)*(H*.82-bidik.yc),fd=bidik.d*(1-.36*dekat)*mundur;if(main)arahTuju=0;else if(!geserX)arahTuju*=1-min(1,dt*.35);
    arah+=(arahTuju+(rumahKini&&!main&&!rebah?sin(now/3600)*.022:0)-arah)*min(1,dt*5);
    cam.position.set(sin(arah)*fd,fy,Math.cos(arah)*fd);cam.lookAt(0,fy,0);cam.updateMatrixWorld();
    const lantaiKini=(1-vP.set(0,0,0).project(cam).y)/2*bidik.h;$('ruang').style.transform=rumahKini?'':`translateY(${lantaiKini-bidik.lt}px) scale(${max(1,bidik.d/fd)})`}
  ikatSabuk.visible=!rebah&&(silatBuka||/^silat_/.test(aksi||''))&&!bajuKini().rok&&!bajuKini().gaun;
  {const lepas=rebah||aksi==='mandi';for(const [id] of AKSESORI)pasangan[id].visible=!lepas&&S.pakai.includes(id);const tutupi=hiasKepala();for(const c of cepol)c.visible=lepas||!(tutupi||S.pakai.some(x=>TUTUPCEPOL.includes(x)))}
  terapkanKlip(dt);
  jagaBingkai(dt);
  gerakMainan(t,dt);
  haluskan(dt);
  gerakOyen(t,dt);gerakGaun(t);
  gerakSantap();
  gerakCiluk();
  bangku.visible=klip==='duduk'&&bobot>.3&&!rebah;
  kepal(/^silat_(pukul|tendang|putar|beruntun|terbang|blok|bangau|martelo|kompas|bencao|c_)/.test(aksi||''));
  if(!rasa&&!rebah&&bobot>.4&&(klip==='kuap'||klip==='kantuk')){rasa='ngantuk';pejam=true;
    if(klip==='kuap'){const fase=aksi==='kuap'?tAksi/dAksi:tKlip/6;m=max(0,sin(max(0,min(1,(fase-.2)/.6))*PI))}}
  if(!rasa&&!rebah){
    const a=aksi||'';
    if(a==='joget')rasa=tAksi%5<3.8?'senang':'nikmat';
    else if(a.startsWith('silat_'))rasa=tAksi>dAksi-1.1?'senang':'semangat';
    else if(a==='makan'){const suap=[.85,1.75,2.65].some(g_=>tAksi>g_-.28&&tAksi<g_+.02);rasa=suap?'senang':'nikmat';
      /* terbuka hanya saat menggigit; mengunyah dengan mulut hampir tertutup */
      m=suap?.5:tAksi>.85&&sin(tAksi*11)>.3?.125:0}
    else if(a==='mandi')rasa='nikmat';
    else if(a==='lambai')rasa='senang';
    else if(a==='lompat')rasa=p>.2&&p<.75?'tawa':'senang';
    else if(a==='tendang')rasa=p<.5?'semangat':'senang';
    else if(a==='geleng')rasa='sedih';
    else if(a==='ayunan')rasa=abs(sin(tAksi*2.4))>.7?'tawa':'senang';
    else if(a==='ciluk')rasa=tAksi<2?'tawa':tAksi<3.6?'kedipSatu':'tawa';
    else if(!a){
      if(dengar)rasa='tanya';
      else if(amp)rasa='';
      else if(main)rasa='semangat';
      else if(S.energi<15){rasa='ngantuk';const u=t%9;if(u<1.8){m=sin(u/1.8*PI);pejam=true;q.kx-=.12*m}}
      else if(min(S.kenyang,S.bersih,S.senang)<35)rasa='sedih';
      else if(t%13<2.2)rasa='senang'}}
  gerakIngin(dt);
  wajah(m,pejam,ceria,rasa,t);R.render(scene,cam)});

/* lapar dan kotor pelan-pelan */
setInterval(()=>{if(document.hidden)return;ubah({kenyang:S.kenyang>30?-.5:0,bersih:S.bersih>30?-.3:0,senang:S.senang>30?-.35:0,energi:tidur||S.energi<30?0:-.03});
  if(!aksi&&!sibuk&&!tidur&&!main&&!dengar&&random()<.2){const x=S.kenyang<35?'Rayya lapar…':S.bersih<35?'Rayya mau mandi.':S.energi<20?'Rayya ngantuk…':S.senang<35?'Main yuk!':'';if(x)say(x)}},6000);
addEventListener('pagehide',matikanMic);
tombolSuara();hud();
$('suara').addEventListener('click',()=>{if(S.suara){nada(520,780,.2,0,'triangle',.4);nada(780,1040,.25,.18,'triangle',.4);say('Suara nyala. Kedengaran tidak?')}else say('Suara dimatikan.')});
say('Halo! Aku Rayya. Sentuh aku, atau ketuk 🎤.',5000);
aturBenda();
addEventListener('pointerdown',()=>siapBicara=true,{capture:true,once:true});
window.__neng={variasi,ingin:k=>{ingin=k;gelembung_.hidden=false},waktu:()=>[aksi,dAksi?tAksi/dAksi:0],klip:()=>[klip,bobot],tangkisBola,tambahLatihan,ketuk:()=>main&&main.ketuk&&main.ketuk(),muka:r=>{lastFace='';wajah(0,false,false,r,0);return cv.toDataURL()},bone,kepal,lajuCewek,silat,pakai,beliAks,pindah,S,reaksi,audio,mulai,cam,T,H,wajah:()=>lastFace};
window.__siap=true;document.body.classList.add('siap');
/* penyimpanan untuk tanpa internet dimulai belakangan supaya tidak berebut dengan permainan */
if('serviceWorker' in navigator&&location.protocol==='https:')setTimeout(()=>navigator.serviceWorker.register('sw.js').catch(()=>{}),12000);
})().catch(function(e){laporGagal(e&&e.message||String(e));throw e});
</script>
</body>
</html>
