/* ---------- simpanan ---------- */
const KEY='neng-bicara-v1';
let S={kenyang:70,bersih:70,energi:80,senang:75,suara:true,waktu:Date.now()};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const clamp=v=>max(0,min(100,v));
{const j=min(8,(Date.now()-S.waktu)/36e5);S.kenyang=max(40,clamp(S.kenyang-j*4));S.bersih=max(40,clamp(S.bersih-j*3));S.senang=max(40,clamp(S.senang-j*3));S.energi=max(70,clamp(S.energi+j*12))}
const NEEDS=[['kenyang','Kenyang','#f28c38','🍎','dapur'],['bersih','Bersih','#3aa7e0','🛁','mandi'],['energi','Energi','#7b3fe4','🌙','kamar'],['senang','Senang','#e8507f','💖','main']];
for(const [k,n,c,i,r] of NEEDS){$('butuh').insertAdjacentHTML('beforeend',`<button id="n_${k}" style="--c:${c}"><span><img src="ikon/${{kenyang:'apel',bersih:'mandi',energi:'kasur',senang:'joget'}[k]}.png" alt=""></span></button>`);$('n_'+k).onclick=()=>pindah(r)}
function hud(){for(const [k,n] of NEEDS){const b=$('n_'+k);b.style.setProperty('--v',S[k]);b.classList.toggle('kurang',S[k]<35);b.setAttribute('aria-label',n+' '+Math.round(S[k])+' persen')}S.waktu=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const ubah=(o)=>{for(const k in o)S[k]=clamp(S[k]+o[k]);hud()};

/* ---------- suara ---------- */
let AC,master;
/* mode audio iPhone: 'playback' untuk bunyi, 'play-and-record' selama mikrofon dipakai */
const modeAudio=m=>{try{navigator.audioSession&&(navigator.audioSession.type=m)}catch(e){}};
function audio(){
  if(!AC){modeAudio('playback'); /* iPhone: tetap bunyi walau mode senyap */
    AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();const tekan=AC.createDynamicsCompressor();master.connect(tekan).connect(AC.destination)}
  master.gain.value=S.suara?1.6:0;if(AC.state!=='running')AC.resume().catch(()=>{});return AC}
/* browser baru mengizinkan bunyi setelah layar disentuh: bangunkan pada sentuhan pertama di mana pun */
for(const ev of ['pointerdown','pointerup','touchend','click','keydown'])addEventListener(ev,()=>{const a=audio();if(!audio.buka){const s=a.createBufferSource();s.buffer=a.createBuffer(1,1,22050);s.connect(a.destination);s.start(0);if(ev!=='pointerdown')audio.buka=true}},true);
/* suara Rayya dan bunyi-bunyian tidak ditumpuk: masing-masing menunggu yang lain selesai */
let suaraSampai=0,nadaSampai=0;
const tunggu=a=>max(0,suaraSampai-a.currentTime);
function nada(f0,f1,d=.15,at=0,type='triangle',v=.2){const a=audio(),t=a.currentTime+at+tunggu(a);nadaSampai=max(nadaSampai,t+d);const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d+.05)}
const efek=(jenis,f,q,lama,v,at=0,serang=.002)=>{const a=audio();if(window.Musik)Musik.derau(a,master,a.currentTime+at,jenis,f,q,lama,v,serang)};
const bunyiAir=()=>{for(let i=0;i<8;i++)efek('bandpass',1800+i%3*500,.6,.5,.09,i*.45,.2)};
const cekikik=()=>{for(let i=0;i<5;i++)nada(620+i*40,880+i*40,.09,i*.11)};

/* ---------- panggung 3D ---------- */
const R=new T.WebGLRenderer({antialias:true,alpha:true});R.setPixelRatio(min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;stage.insertBefore(R.domElement,$('malam'));
const scene=new T.Scene(),cam=new T.PerspectiveCamera(28,1,.1,50);
scene.add(new T.HemisphereLight('#ffffff','#d9a98c',2.1));
const sun=new T.DirectionalLight('#fff3e6',1.5);sun.position.set(1.5,3,3);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-1.5,right:1.5,top:2.5,bottom:-.5});sun.shadow.normalBias=.02;scene.add(sun);
const tepi=new T.DirectionalLight('#ffe2c4',1.1);tepi.position.set(-2,2.4,-2.2);scene.add(tepi);
const lantai=new T.Mesh(new T.PlaneGeometry(8,8),new T.ShadowMaterial({opacity:.18}));lantai.rotation.x=-PI/2;lantai.receiveShadow=true;scene.add(lantai);

let ruang='main',rebah=false;

