/* Iringan buatan sendiri, disintesis langsung: tidak ada berkas lagu yang diunduh.
   Musik.pemain(ctx, tujuan) -> {atur(nama), tik(), redam(ya)} */
(function(){
'use strict';
const hz=m=>440*Math.pow(2,(m-69)/12);
const desis=new WeakMap();
function bising(c){let b=desis.get(c);if(!b){b=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=b.getChannelData(0);let s=12345;for(let i=0;i<d.length;i++){s=(s*1103515245+12345)&0x7fffffff;d[i]=s/0x3fffffff-1}desis.set(c,b)}return b}
function amplop(c,out,t,v,serang,lama){const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+serang);g.gain.exponentialRampToValueAtTime(.0001,t+lama);g.connect(out);return g}
function osc(c,out,t,jenis,f0,f1,lama,v,serang=.008,geser=lama){const o=c.createOscillator();o.type=jenis;o.frequency.setValueAtTime(f0,t);if(f1!==f0)o.frequency.exponentialRampToValueAtTime(f1,t+geser);o.connect(amplop(c,out,t,v,serang,lama));o.start(t);o.stop(t+lama+.05);return o}
function derau(c,out,t,jenis,f,q,lama,v,serang=.002){const s=c.createBufferSource(),fl=c.createBiquadFilter();s.buffer=bising(c);fl.type=jenis;fl.frequency.value=f;fl.Q.value=q;s.connect(fl).connect(amplop(c,out,t,v,serang,lama));s.start(t,(t*7.3)%.5);s.stop(t+lama+.05)}
/* ---------- alat musik ---------- */
const alat={
  dum:(c,o,t)=>osc(c,o,t,'sine',150,48,.28,.75,.004,.14),
  tepuk:(c,o,t)=>{for(const d of [0,.012,.025])derau(c,o,t+d,'bandpass',1500,.8,.12,.3)},
  cek:(c,o,t)=>derau(c,o,t,'highpass',7000,.7,.05,.13),
  /* kendang: "dung" rendah dan "tak" kering */
  dung:(c,o,t)=>{osc(c,o,t,'sine',190,95,.24,.6,.003,.09);derau(c,o,t,'lowpass',500,1,.05,.2)},
  tak:(c,o,t)=>{derau(c,o,t,'bandpass',900,3,.07,.55);osc(c,o,t,'triangle',420,300,.06,.18)},
  gong:(c,o,t)=>{for(const [f,v] of [[98,.4],[147.3,.16],[233,.08]])osc(c,o,t,'sine',f,f*.99,1.8,v,.01)},
  bas:(c,o,t,m,d)=>{osc(c,o,t,'triangle',hz(m),hz(m),d,.34,.01);osc(c,o,t,'sine',hz(m-12),hz(m-12),d,.2,.01)},
  petik:(c,o,t,m,d)=>{osc(c,o,t,'triangle',hz(m),hz(m),d,.2,.004);osc(c,o,t,'square',hz(m+12),hz(m+12),d*.35,.035,.002)},
  suling:(c,o,t,m,d)=>{const s=osc(c,o,t,'sine',hz(m),hz(m),d,.22,.05),g=c.createGain(),v=c.createOscillator();v.frequency.value=5.5;g.gain.value=hz(m)*.012;v.connect(g).connect(s.frequency);v.start(t+.08);v.stop(t+d);derau(c,o,t,'bandpass',hz(m)*2,12,d*.8,.04,.04)},
  lonceng:(c,o,t,m,d)=>{osc(c,o,t,'sine',hz(m),hz(m),d,.16,.004);osc(c,o,t,'sine',hz(m)*3.01,hz(m)*3.01,d*.4,.04,.002)},
  gelembung:(c,o,t,m)=>osc(c,o,t,'sine',hz(m),hz(m+14),.09,.12,.004)
};
/* ---------- lagu: pola 16 ketukan kecil per baris; melodi ditulis sebagai nada MIDI, 0 = diam ---------- */
const P=s=>s.replace(/ /g,'').split('').map(x=>x==='x');
const N=s=>s.trim().split(/\s+/).map(Number);
const LAGU={
  hiphop:{bpm:94,ayun:.14,pukul:{dum:'x... ...x ..x. ....',tepuk:'.... x... .... x...',cek:'x.x. x.x. x.x. x.xx'},alur:['bas',N('36 0 0 36  0 0 39 0  41 0 0 41  0 43 0 0'),.3],melodi:['petik',N('72 0 75 0  0 77 0 75  0 0 72 0  70 0 0 0  72 0 75 0  0 79 0 77  0 75 0 0  72 0 0 0'),.25]},
  latin:{bpm:104,pukul:{dum:'x... x... x... x...',tak:'...x ..x. ...x ..x.',cek:'x.xx x.xx x.xx x.xx'},alur:['bas',N('43 0 0 43  0 0 50 0  48 0 0 48  0 0 50 0'),.25],melodi:['petik',N('67 0 71 0  74 0 71 74  0 72 0 71  0 69 0 0  69 0 72 0  76 0 72 76  0 74 0 72  0 71 0 0'),.22]},
  ceria:{bpm:118,ayun:.18,pukul:{dum:'x... x... x... x...',tepuk:'.... x... .... x...',cek:'..x. ..x. ..x. ..x.'},alur:['bas',N('41 0 48 0  41 0 48 0  46 0 53 0  43 0 50 0'),.2],melodi:['lonceng',N('77 0 0 81  0 0 84 0  82 0 81 0  79 0 0 0  77 0 0 79  0 0 81 0  84 0 86 0  84 0 0 0'),.3]},
  goyang:{bpm:122,ayun:.1,pukul:{dung:'x..x ..x. x..x ....',tak:'..x. x... ..x. x.xx',cek:'x.x. x.x. x.x. x.x.'},alur:['bas',N('45 0 0 45  52 0 0 0  50 0 0 50  52 0 45 0'),.22],melodi:['suling',N('69 0 72 74  76 0 74 72  74 0 0 0  0 0 0 0  76 0 77 76  74 0 72 74  69 0 0 0  0 0 0 0'),.3]},
  capoeira:{bpm:108,pukul:{dung:'x... x.x. x... x.x.',tak:'..x. ...x ..x. ...x',cek:'xxx. xxx. xxx. xxx.'},melodi:['petik',N('57 0 57 0  59 0 0 0  57 0 57 0  60 0 59 0'),.2]},
  silat:{bpm:100,gong:true,pukul:{dung:'x..x .... x..x ..x.',tak:'..x. x.xx ..x. x.x.'},melodi:['suling',N('74 0 0 75  0 0 79 0  81 0 79 75  74 0 0 0  81 0 0 82  0 0 81 79  75 0 79 0  74 0 0 0'),.45]},
  mandi:{bpm:112,pukul:{cek:'..x. ..x. ..x. ..x.'},alur:['gelembung',N('72 0 0 79  0 76 0 0  84 0 0 74  0 0 81 0'),.1],melodi:['lonceng',N('72 0 76 0  79 0 76 0  77 0 81 0  79 0 0 0'),.3]},
  tidur:{bpm:64,keras:.5,henti:48,alur:['bas',N('48 0 0 0  0 0 0 0  53 0 0 0  0 0 0 0'),1.6],melodi:['lonceng',N('76 0 0 0  79 0 0 0  81 0 79 0  76 0 0 0  74 0 0 0  77 0 0 0  76 0 74 0  72 0 0 0'),1.2]}
};
for(const l of Object.values(LAGU))for(const k in l.pukul||{})l.pukul[k]=P(l.pukul[k]);
/* jadwalkan satu langkah (seperenambelas) ke-i */
function langkah(c,out,l,i,t){
  const d=60/l.bpm/4;if(i%2&&l.ayun)t+=d*l.ayun;
  for(const k in l.pukul||{})if(l.pukul[k][i%16])alat[k](c,out,t);
  for(const bagian of [l.alur,l.melodi])if(bagian){const [nama,nada,lama]=bagian,m=nada[i%nada.length];if(m)alat[nama](c,out,t,m,lama)}
  if(l.gong&&i%64===0)alat.gong(c,out,t)}
function pemain(c,tujuan){
  let kini=null,bus=null,i=0,t=0,mulaiT=0,pelan=false;
  const keras=()=>(LAGU[kini].keras||.62)*(pelan?.3:1);
  return {
    atur(nama){if(nama===kini)return;
      if(bus){const lama=bus;lama.gain.setTargetAtTime(.0001,c.currentTime,.05);setTimeout(()=>lama.disconnect(),600);bus=null}
      kini=LAGU[nama]?nama:null;if(!kini)return;
      bus=c.createGain();bus.gain.value=keras();bus.connect(tujuan);i=0;t=mulaiT=c.currentTime+.06},
    /* panggil sesering mungkin; hanya menjadwalkan sepertiga detik ke depan, jadi bisa berhenti kapan saja */
    tik(){if(!kini)return;const l=LAGU[kini],d=60/l.bpm/4;
      if(t<c.currentTime-.2)t=c.currentTime+.05;
      while(t<c.currentTime+.35){if(l.henti&&t-mulaiT>l.henti)return;langkah(c,bus,l,i++,t);t+=d}},
    redam(ya){if(ya===pelan)return;pelan=ya;if(bus)bus.gain.setTargetAtTime(keras(),c.currentTime,.08)},
    get nama(){return kini}
  }}
/* untuk contoh rekaman: susun satu lagu selama "detik" ke dalam konteks luring */
function susun(c,out,nama,awal,detik){const l=LAGU[nama],d=60/l.bpm/4,g=c.createGain();g.gain.value=l.keras||.62;g.connect(out);for(let i=0;i*d<detik;i++)langkah(c,g,l,i,awal+i*d)}
window.Musik={pemain,susun,alat,derau,daftar:Object.keys(LAGU)};
})();
