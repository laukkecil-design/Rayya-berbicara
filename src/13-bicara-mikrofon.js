/* ---------- keadaan ---------- */
let aksi=null,tAksi=0,dAksi=0,tidur=false,sibuk=false,mulut=0,amp=null,dengar=false,main=null;
let tarian='joget',jogetBuka=false;
const TARIAN=[['joget','🕺','Hip hop'],['macarena','💃','Macarena'],['maraschino','🍒','Maraschino'],['goyang1','🌴','Goyang ayun'],['goyang2','🌴','Goyang lincah']];
let giliranJoget=0;
const VARIASI={pukul:['pukul','blok'],tendang:['tendang','martelo','kompas','bencao','terbang','bangau'],salto:['monyet','macaco','pamungkas'],putar:['putar','jurus','harimau']},giliran={};
const variasi=j=>silat(VARIASI[j][(giliran[j]=(giliran[j]===undefined?-1:giliran[j])+1)%VARIASI[j].length]);
const mulai=(a,d)=>{const G=window.GERAK&&window.GERAK.klip;
  if(G){if(a==='joget')d=min(14,(G[tarian]||G.joget).n/30);else if(a==='geli')d=gelak>=3?min(8,G.duduk.n/30):gelak===2?min(6.5,G.tawa2.n/30):4;else if(a.startsWith('silat_')&&G[a.slice(6)])d=min(8,G[a.slice(6)].n/30);
    else if(a==='lompat'&&G.lompat)d=min(3,G.lompat.n/30);else if(a==='aduhKaki'&&G.sakit)d=3.2;else if(a==='pusing'&&G.pusing)d=4.5;else if(a==='geleng'&&G.geleng)d=min(2.6,G.geleng.n/30);else if(a.startsWith('cubit')&&G.cubit)d=.55+min(3.4,G.cubit.n/30)}
  aksi=a;tAksi=0;dAksi=d};

/* ---------- bicara ---------- */
function putar(buf,rate){return new Promise(res=>{const a=audio(),s=a.createBufferSource(),an=a.createAnalyser();an.fftSize=512;const d=new Float32Array(512);s.buffer=buf;s.playbackRate.value=rate;s.connect(an);an.connect(master);
  amp=()=>{an.getFloatTimeDomainData(d);let x=0;for(const v of d)x+=v*v;return min(1,Math.sqrt(x/512)*7)};s.onended=()=>{amp=null;res()};s.start()})}
/* ---------- mikrofon: TAHAN tombol untuk bicara, KETUK untuk mendengar terus ---------- */
let mic=null,membuka=null,tahan=false,otomatis=false,tekanMic=0;
function tandaMic(){const b=$('bMic');b.setAttribute('aria-pressed',!!(tahan||otomatis));b.classList.toggle('tahan',tahan);$('ketMic').textContent=tahan?'Dengar':otomatis?'Aktif':'Bicara'}
function matikanMic(){otomatis=tahan=false;
  if(mic){mic.stream.getTracks().forEach(t=>t.stop());mic.proc.disconnect();mic.src.disconnect();mic=null}dengar=false;modeAudio('playback');tandaMic()}
function bukaMic(){
  if(mic&&mic.stream.getAudioTracks()[0].readyState==='live')return Promise.resolve(true);
  return membuka||(membuka=(async()=>{
    let stream;try{audio();modeAudio('play-and-record');stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}
    catch(e){modeAudio('playback');otomatis=tahan=false;tandaMic();lembar('<div style="font-size:84px;line-height:1.1">🎤</div><h2>Minta tolong Ayah atau Bunda, ya</h2><div>Mikrofon belum diizinkan. Buka izin mikrofon di pengaturan browser.</div><button class="besar" data-x>Oke</button>');
      $('isiLembar').querySelector('[data-x]').onclick=()=>{$('lembar').hidden=true};ngomong('Minta tolong Ayah atau Bunda, ya.');return false}
    const a=audio(),src=a.createMediaStreamSource(stream),proc=a.createScriptProcessor(2048,1,1);
    const M={stream,src,proc,chunks:[],pre:[],bicara:false,hening:0,noise:.01};
    proc.onaudioprocess=ev=>{
      const x=new Float32Array(ev.inputBuffer.getChannelData(0));ev.outputBuffer.getChannelData(0).fill(0);
      if((sibuk||tidur||main||ngoceh||animeBunyi||(iringan&&iringan.nama))&&!tahan){M.chunks=[];M.pre=[];M.bicara=false;return}
      let e=0;for(const v of x)e+=v*v;e=Math.sqrt(e/x.length);
      const keras=e>max(.025,M.noise*3),dt=x.length/a.sampleRate;
      if(tahan){if(!M.bicara){M.bicara=true;M.chunks=M.pre.slice(-2);dengar=true;say('Rayya dengar…',0)}M.chunks.push(x);if(M.chunks.length*dt>12)selesaiBicara();return}
      if(!otomatis){M.pre.push(x);if(M.pre.length>6)M.pre.shift();return}
      if(!M.bicara){M.pre.push(x);if(M.pre.length>6)M.pre.shift();if(keras){M.bicara=true;M.chunks=M.pre.slice();M.hening=0;dengar=true;say('Rayya dengar…',0)}else M.noise=M.noise*.95+e*.05;return}
      M.chunks.push(x);M.hening=keras?0:M.hening+dt;
      if(M.hening>.7||M.chunks.length*dt>8)selesaiBicara()};
    src.connect(proc);proc.connect(a.destination);mic=M;return true})().finally(()=>membuka=null))}
/* perkiraan nada dasar (Hz) dengan autokorelasi, lalu pilih percepatan menuju sekitar 320 Hz */
function lajuCewek(o,sr){const lompat=max(1,Math.round(sr/11025)),r=sr/lompat,N=600,nada_=[];
  for(let mulai_=0;mulai_+N*lompat*2<o.length&&nada_.length<40;mulai_+=N*lompat){const x=[];for(let i=0;i<N*1.5;i++)x.push(o[mulai_+i*lompat]||0);
    let e=0;for(let i=0;i<N;i++)e+=x[i]*x[i];if(e/N<.004)continue;let best=0,lag=0;
    for(let L=Math.floor(r/450);L<=Math.ceil(r/75);L++){let c=0,f=0;for(let i=0;i<N;i++){c+=x[i]*x[i+L];f+=x[i+L]*x[i+L]}const k=c/Math.sqrt(e*f+1e-9);if(k>best+.02){best=k;lag=L}}
    if(best>.6)nada_.push(r/lag)}
  if(!nada_.length)return 1.45;nada_.sort((p,q)=>p-q);return max(1.22,min(1.85,320/nada_[nada_.length>>1]))}
async function selesaiBicara(){
  const M=mic;if(!M||!M.bicara)return;const chunks=M.chunks;M.chunks=[];M.pre=[];M.bicara=false;dengar=false;
  const a=audio(),n=chunks.reduce((t,c)=>t+c.length,0);
  if(n/a.sampleRate<.45){say('');return}
  sibuk=true;const buf=a.createBuffer(1,n,a.sampleRate),o=buf.getChannelData(0);let i=0;for(const c of chunks){o.set(c,i);i+=c.length}
  let pk=0;for(const v of o)pk=max(pk,abs(v));const k=min(6,.9/(pk||1));for(let j=0;j<o.length;j++)o[j]*=k;
  say('');await putar(buf,lajuCewek(o,a.sampleRate));ubah({senang:3});setTimeout(()=>sibuk=false,250)}
const bMic=$('bMic');
bMic.addEventListener('pointerdown',e=>{e.preventDefault();if(tidur){say('Ssst… Rayya lagi tidur.');return}
  try{bMic.setPointerCapture(e.pointerId)}catch(x){}
  audio();if(ngoceh){speechSynthesis.cancel();ngoceh=false}tekanMic=performance.now();tahan=true;tandaMic();bukaMic()});
function lepasMic(){if(!tahan)return;tahan=false;
  if(performance.now()-tekanMic<700){ /* ketukan singkat: nyalakan atau matikan dengar terus */
    if(otomatis){matikanMic();say('Mikrofon mati.');return}
    otomatis=true;if(mic){mic.bicara=false;mic.chunks=[];dengar=false}say('Rayya mendengarkan terus. Ayo bicara!',3500);bukaMic()}
  else selesaiBicara();
  tandaMic()}
bMic.addEventListener('pointerup',lepasMic);bMic.addEventListener('pointercancel',lepasMic);
bMic.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){tekanMic=performance.now();tahan=true;tandaMic();bukaMic()}});bMic.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')lepasMic()});
bMic.addEventListener('contextmenu',e=>e.preventDefault());
/* demi privasi: mikrofon selalu mati saat game dibuka, dan dimatikan saat pindah aplikasi */
addEventListener('visibilitychange',()=>{if(document.hidden)matikanMic();else audio()});

/* ---------- suara di iPhone ---------- */
function wav(detik,hz){const sr=22050,n=sr*detik|0,d=new DataView(new ArrayBuffer(44+n*2)),tulis=(o,t)=>[...t].forEach((c,i)=>d.setUint8(o+i,c.charCodeAt(0)));
  tulis(0,'RIFF');d.setUint32(4,36+n*2,true);tulis(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,sr,true);d.setUint32(28,sr*2,true);d.setUint16(32,2,true);d.setUint16(34,16,true);tulis(36,'data');d.setUint32(40,n*2,true);
  if(hz)for(let i=0;i<n;i++)d.setInt16(44+i*2,sin(i/sr*2*PI*hz*(i<n/2?1:1.5))*18000,true);
  return URL.createObjectURL(new Blob([d.buffer],{type:'audio/wav'}))}
/* di iPhone, elemen audio yang berputar membuat bunyi game tetap keluar saat mode senyap */
const diam=new Audio(wav(.5,0));diam.loop=true;diam.setAttribute('playsinline','');
addEventListener('click',()=>{if(diam.paused)diam.play().catch(()=>{})},true);
/* ---------- suara mulut: deretan suku kata dengan resonansi vokal ---------- */
function getar_(f0,f1,formant,d,at=0,v=.5){const a=audio(),t=a.currentTime+at+tunggu(a);nadaSampai=max(nadaSampai,t+d);const o=a.createOscillator(),getar=a.createOscillator(),dalam=a.createGain(),gn=a.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);getar.frequency.value=7;dalam.gain.value=f0*.025;getar.connect(dalam).connect(o.frequency);
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+.025);gn.gain.exponentialRampToValueAtTime(.001,t+d);gn.connect(master);
  for(const [hz,q,k] of [[formant,5,1],[formant*1.9,8,.5],[3400,10,.18]]){const fl=a.createBiquadFilter(),g2=a.createGain();fl.type='bandpass';fl.frequency.value=hz;fl.Q.value=q;g2.gain.value=k;o.connect(fl).connect(g2).connect(gn)}
  o.start(t);getar.start(t);o.stop(t+d+.05);getar.stop(t+d+.05)}
/* kalimat Rayya diucapkan dengan suara perempuan bawaan perangkat bila tersedia */
let ngoceh=false,tNgoceh;
/* semua suara Rayya memakai rekaman anime; pemanggil lama tetap dipakai, isinya diarahkan ke rekaman */
function suku(f0,f1,formant,d,at=0){const main_=()=>anime(f0<400?'sapa':'kaget');at?setTimeout(main_,at*1000):main_()}
function suaraCewek(){const v=window.speechSynthesis?speechSynthesis.getVoices().filter(x=>x.lang.replace('_','-').toLowerCase().startsWith('id')):[];
  return v.find(x=>/damayanti|gadis|female|wanita|perempuan/i.test(x.name))||v.find(x=>!/andika|ardi|\bmale\b|pria/i.test(x.name))||null}
function ucapCewek(u,v){u.voice=v;u.lang='id-ID';u.pitch=1.75;u.rate=1.05}
function bacakan(t){const v=suaraCewek();if(!v||!S.suara||sibuk)return;const u=new SpeechSynthesisUtterance(t.replace(/[^\p{L}\p{N} ,.!?]/gu,''));ucapCewek(u,v);
  const usai=()=>{clearTimeout(tNgoceh);tNgoceh=setTimeout(()=>ngoceh=false,300)};ngoceh=true;clearTimeout(tNgoceh);tNgoceh=setTimeout(usai,1200+t.length*100);u.onend=u.onerror=usai;speechSynthesis.cancel();speechSynthesis.speak(u)}
/* kalimat petunjuk dibacakan suara bawaan HP (anak kecil belum bisa membaca); seruan ciluk ba tetap rekaman */
function ngomong(t){if(/^(Ciluk|Baa)/.test(t)){anime(t[0]==='B'?'tawa':'sapa');return}
  const a=audio(),jeda=max(0,suaraSampai-a.currentTime,nadaSampai-a.currentTime);
  if(jeda<.05){bacakan(t);return}
  setTimeout(()=>bacakan(t),min(2,jeda+.2)*1000)}
const tawa=()=>anime('tawa');
const aduh=()=>anime('kaget');
const hmm=()=>anime('sapa');

