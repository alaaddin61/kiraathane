// Oyunların ortak kısmı: kart çizimi, sesler, bot konuşmaları, ayarlar, adım adım yükleme.
// Değişince index.html, batak.html, pisti.html, blof.html, king.html, tavla.html, elli.html, okey.html, yuzbir.html, dost.html, dama.html ve sw.js içindeki "ortak.js?16" sayısı artırılır, yoksa telefon eskisini kullanır.
// iPhone iki parmakla yakınlaştırmayı ayrıca soruyor
for(const o of ['gesturestart','touchmove'])document.addEventListener(o,e=>{if(o[0]==='g'||e.touches.length>1)e.preventDefault();},{passive:false});
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<!-- Kart desenleri: Adrian Kennard, me.uk/cards (CC0), github.com/letele/playing-cards -->
<symbol id="p0" viewBox="-500 -500 1000 1000" overflow="visible"><path d="M0 -500C100 -250 355 -100 355 185A150 150 0 0 1 55 185A10 10 0 0 0 35 185C35 385 85 400 130 500L-130 500C-85 400 -35 385 -35 185A10 10 0 0 0 -55 185A150 150 0 0 1 -355 185C-355 -100 -100 -250 0 -500Z"/></symbol>
<symbol id="p1" viewBox="-500 -500 1000 1000" overflow="visible"><path d="M0 -300C0 -400 100 -500 200 -500C300 -500 400 -400 400 -250C400 0 0 400 0 500C0 400 -400 0 -400 -250C-400 -400 -300 -500 -200 -500C-100 -500 0 -400 -0 -300Z"/></symbol>
<symbol id="p2" viewBox="-500 -500 1000 1000" overflow="visible"><path d="M-400 0C-350 0 0 -450 0 -500C0 -450 350 0 400 0C350 0 0 450 0 500C0 450 -350 0 -400 0Z"/></symbol>
<symbol id="p3" viewBox="-500 -500 1000 1000" overflow="visible"><path d="M30 150C35 385 85 400 130 500L-130 500C-85 400 -35 385 -30 150A10 10 0 0 0 -50 150A210 210 0 1 1 -124 -51A10 10 0 0 0 -110 -65A230 230 0 1 1 110 -65A10 10 0 0 0 124 -51A210 210 0 1 1 50 150A10 10 0 0 0 30 150Z"/></symbol>
<symbol id="n14" viewBox="-500 -500 1000 1000"><path d="M-270 460L-110 460M-200 450L0 -460L200 450M110 460L270 460M-120 130L120 130"/></symbol>
<symbol id="n2" viewBox="-500 -500 1000 1000"><path d="M-225 -225C-245 -265 -200 -460 0 -460C 200 -460 225 -325 225 -225C225 -25 -225 160 -225 460L225 460L225 300"/></symbol>
<symbol id="n3" viewBox="-500 -500 1000 1000"><path d="M-250 -320L-250 -460L200 -460L-110 -80C-100 -90 -50 -120 0 -120C200 -120 250 0 250 150C250 350 170 460 -30 460C-230 460 -260 300 -260 300"/></symbol>
<symbol id="n4" viewBox="-500 -500 1000 1000"><path d="M50 460L250 460M150 460L150 -460L-300 175L-300 200L270 200"/></symbol>
<symbol id="n5" viewBox="-500 -500 1000 1000"><path d="M170 -460L-175 -460L-210 -115C-210 -115 -200 -200 0 -200C100 -200 255 -80 255 120C255 320 180 460 -20 460C-220 460 -255 285 -255 285"/></symbol>
<symbol id="n6" viewBox="-500 -500 1000 1000"><path d="M-250 100A250 250 0 0 1 250 100L250 210A250 250 0 0 1 -250 210L-250 -210A250 250 0 0 1 0 -460C150 -460 180 -400 200 -375"/></symbol>
<symbol id="n7" viewBox="-500 -500 1000 1000"><path d="M-265 -320L-265 -460L265 -460C135 -200 -90 100 -90 460"/></symbol>
<symbol id="n8" viewBox="-500 -500 1000 1000"><path d="M-1 -50A205 205 0 1 1 1 -50L-1 -50A255 255 0 1 0 1 -50Z"/></symbol>
<symbol id="n9" viewBox="-500 -500 1000 1000"><path d="M250 -100A250 250 0 0 1 -250 -100L-250 -210A250 250 0 0 1 250 -210L250 210A250 250 0 0 1 0 460C-150 460 -180 400 -200 375"/></symbol>
<symbol id="n10" viewBox="-500 -500 1000 1000"><path d="M-260 430L-260 -430M-50 0L-50 -310A150 150 0 0 1 250 -310L250 310A150 150 0 0 1 -50 310Z"/></symbol>
<symbol id="n11" viewBox="-500 -500 1000 1000"><path d="M50 -460L250 -460M150 -460L150 250A100 100 0 0 1 -250 250L-250 220"/></symbol>
<symbol id="n12" viewBox="-500 -500 1000 1000"><path d="M-260 100C40 100 -40 460 260 460M-175 0L-175 -285A175 175 0 0 1 175 -285L175 285A175 175 0 0 1 -175 285Z"/></symbol>
<symbol id="n13" viewBox="-500 -500 1000 1000"><path d="M-285 -460L-85 -460M-185 -460L-185 460M-285 460L-85 460M85 -460L285 -460M185 -440L-170 155M85 460L285 460M185 440L-10 -70"/></symbol>
</defs></svg>`);
const S=['♠','♥','♦','♣'], R={11:'J',12:'Q',13:'K',14:'A'};
const SN=['Maça','Kupa','Karo','Sinek'],RN={11:'Vale',12:'Kız',13:'Papaz',14:'As'}; // ekran okuyucu için

const $=id=>document.getElementById(id);

// ---- ayarlar: zorluk (botun rastgele oynama oranı) ve oyun hızı ----
const SPD={yavas:1.4,normal:1,hizli:.55},RAND={kolay:.6,orta:.2,zor:0};
let OPT={diff:'orta',spd:'normal',len:'8',hedef:'101'};try{Object.assign(OPT,JSON.parse(localStorage.getItem('batak-opt')||'{}'));}catch{}
if(!(OPT.spd in SPD))OPT.spd='normal';if(!(OPT.diff in RAND))OPT.diff='orta';
// görünüm: masa renkleri (ortadan kenara) ve kart arkasının ana rengi
const FELT={yesil:['#1b7a4b','#0f5132','#0a3521','#062417'],mavi:['#2a6299','#1a4470','#112e4d','#0a1c30'],bordo:['#8f3346','#64202f','#43131e','#270a11'],gri:['#4f5761','#353b43','#23272d','#131619']};
const BACK={kirmizi:'8f1d2c',mavi:'1d3f8f',yesil:'1c6b3f'},BACKCSS=getComputedStyle(document.documentElement).getPropertyValue('--back');
// seviyeyle açılan masalar (5. değer: kumaşın üstündeki doku) ve kart arkaları
Object.assign(FELT,{gece:['#2c3270','#1c1f4e','#121433','#0a0b1e','radial-gradient(circle,#ffe9a8aa 0 1px,transparent 1.8px) 12px 20px/97px 113px,radial-gradient(circle,#ffffff88 0 .8px,transparent 1.5px) 60px 70px/71px 83px,radial-gradient(circle,#ffffff55 0 .7px,transparent 1.3px) 30px 5px/43px 59px'],
  ahsap:['#74482a','#5d371b','#412510','#261407','repeating-linear-gradient(90deg,#0006 0 2px,#ffffff12 2px 3px,transparent 3px 118px),repeating-linear-gradient(90deg,#0000001c 0 2px,transparent 2px 7px,#ffffff09 7px 8px,transparent 8px 19px),repeating-linear-gradient(90.6deg,#0000001f 0 3px,transparent 3px 31px)'],
  mor:['#6a3a86','#4b2662','#321743','#1b0c26','repeating-linear-gradient(118deg,#ffffff0d 0,transparent 46px,#0000001f 92px,transparent 138px,#ffffff0d 184px),repeating-linear-gradient(30deg,#ffffff06 0 1px,transparent 1px 3px)']});
const DOKU='repeating-radial-gradient(circle at 30% 30%,#ffffff06 0 1px,transparent 1px 3px)';
const svgArka=(desen,W,H,ic,cer,kenar,orta)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 142" preserveAspectRatio="none"><defs><pattern id="d" x="50" y="71" width="${W}" height="${H}" patternUnits="userSpaceOnUse">${desen}</pattern></defs><rect width="100" height="142" fill="${kenar}"/><rect x="6" y="6" width="88" height="130" rx="4" fill="${ic}"/><rect x="6" y="6" width="88" height="130" rx="4" fill="url(#d)" stroke="${cer}" stroke-width="2"/>${orta}</svg>`)}")`;
const yildiz=(x,y,r,f)=>`<path fill="${f}" d="M${[...Array(16)].map((_,i)=>{const q=i*Math.PI/8,k=i%2?r*.765:r;return (x+k*Math.sin(q)).toFixed(1)+' '+(y-k*Math.cos(q)).toFixed(1);}).join('L')}Z"/>`; // sekiz köşeli
const basamak=(x,y,n,u,f)=>`<path fill="${f}" d="${[...Array(2*n+1)].map((_,i)=>{const k=n-Math.abs(i-n);return `M${x-(k+.5)*u} ${y+(i-n-.5)*u}h${(2*k+1)*u}v${u}h${-(2*k+1)*u}z`;}).join('')}"/>`; // kilim baklavası
Object.assign(BACK,{
  siyah:svgArka('<g fill="none" stroke="#d9ab4a" stroke-width=".9"><path d="M0 11a11 11 0 0 1 22 0M3.5 11a7.500 7.500 0 0 1 15 0M7 11a4 4 0 0 1 8 0M-11 22a11 11 0 0 1 22 0M-7.500 22a7.500 7.500 0 0 1 15 0M-4 22a4 4 0 0 1 8 0M11 22a11 11 0 0 1 22 0M14.500 22a7.500 7.500 0 0 1 15 0M18 22a4 4 0 0 1 8 0"/></g>',22,22,'#17130f','#d9ab4a','#0b0907',
    '<path d="M50 41L74 71L50 101L26 71Z" fill="#17130f" stroke="#d9ab4a" stroke-width="2"/><path d="M50 48L68.500 71L50 94L31.500 71Z" fill="none" stroke="#d9ab4a" stroke-width=".8"/><path d="M50 57C54 64 62 68 62 75C62 81 55 82 51.500 78L54 86H46L48.500 78C45 82 38 81 38 75C38 68 46 64 50 57Z" fill="#edc566"/>'),
  cini:svgArka(yildiz(11,11,8.500,'#f7f4ea')+yildiz(11,11,5.500,'#1fa3a8')+'<circle cx="11" cy="11" r="1.900" fill="#d0392b"/>'+[[0,0],[22,0],[0,22],[22,22]].map(([x,y])=>`<path d="M${x-4} ${y}L${x} ${y-4}L${x+4} ${y}L${x} ${y+4}Z" fill="#6fc3d8"/>`).join(''),22,22,'#17408f','#17408f','#f7f4ea',
    yildiz(50,71,27,'#f7f4ea')+yildiz(50,71,24,'#17408f')+yildiz(50,71,18,'#1fa3a8')+yildiz(50,71,15,'#f7f4ea')+'<path d="M50 59C53 62 55 64 58 61C59 71 56 77 50 78C44 77 41 71 42 61C45 64 47 62 50 59Z" fill="#d0392b"/><path d="M50 78V84M50 83C54 83 56 80 57 77M50 83C46 83 44 80 43 77" fill="none" stroke="#17408f" stroke-width="1.600"/>'),
  kilim:svgArka('<path fill="#1f3157" d="M0 0h44v3h-44zM0 41h44v3h-44z"/>'+[0,1,2,3,4,5,6,7,8,9,10].map(k=>`<path fill="#efe0bd" d="M${k*4+1} 0h2v3h-2zM${k*4+1} 41h2v3h-2z"/>`).join('')+basamak(22,22,8,2,'#1f3157')+basamak(22,22,6,2,'#e0a03a')+basamak(22,22,4,2,'#a82a20')+basamak(22,22,2,2,'#efe0bd')+basamak(0,22,4,2,'#e0a03a')+basamak(0,22,2,2,'#1f3157')+basamak(44,22,4,2,'#e0a03a')+basamak(44,22,2,2,'#1f3157'),44,44,'#a82a20','#1f3157','#efe0bd',
    basamak(50,71,8,3,'#efe0bd')+basamak(50,71,7,3,'#1f3157')+basamak(50,71,5,3,'#a82a20')+basamak(50,71,3,3,'#e0a03a')+basamak(50,71,1,3,'#1f3157'))});
const arka=v=>BACK[v].length>6?BACK[v]:BACKCSS.replaceAll('8f1d2c',BACK[v]);
const AD={felt:{yesil:'Yeşil',mavi:'Mavi',bordo:'Bordo',gri:'Gri',gece:'Gece',ahsap:'Ahşap',mor:'Kadife'},back:{kirmizi:'Kırmızı',mavi:'Mavi',yesil:'Yeşil',siyah:'Altın',cini:'Çini',kilim:'Kilim'}};

// ---- seviye: bütün oyunlar aynı puana yazar, ödüller yalnızca görünüşü değiştirir ----
const SON=20,ESIK=s=>25*s*(s-1),sevNo=n=>{let s=1;while(s<SON&&n>=ESIK(s+1))s++;return s;}; // 2. seviye 50, 5. 500, 10. 2250, 20. 9500 puan
const UNVAN=[[16,'Kahvenin Kralı'],[10,'Usta'],[5,'Kalfa'],[1,'Çırak']],unvan=s=>UNVAN.find(u=>s>=u[0])[1];
const ODUL=[[2,'felt','gece'],[4,'back','siyah'],[6,'felt','ahsap'],[8,'back','cini'],[11,'felt','mor'],[14,'back','kilim']],odulAd=o=>AD[o[1]][o[2]]+(o[1]==='felt'?' masa':' kart arkası');
let PUAN=0;
function puanOku(){const al=k=>{try{return JSON.parse(localStorage.getItem(k))||{};}catch{return {};}};let v=null;try{v=localStorage.getItem('oyun-puan');}catch{}
  if(v!==null&&+v>=0)return PUAN=+v;
  for(const o of ['batak','pisti']){for(const s of Object.values(al(o+'-stat')))PUAN+=(+s.oyun||0)*20+(+s.galip||0)*30; // ilk açılış: eski oyunlar da sayılır
    const z=al(o+'-rozet');PUAN+=Object.keys(z.al||{}).length*40+(+z.gun||0)*25;}
  puanYaz();}
function puanYaz(){try{localStorage.setItem('oyun-puan',PUAN);}catch{}}
puanOku();
const kilit=(k,v)=>{const o=ODUL.find(o=>o[1]===k&&o[2]===v);return o&&o[0]>sevNo(PUAN)?o[0]:0;};
// oyun ya da el bitince çağrılır, sonuç tablosunda görünecek yazıyı döndürür; kat: kısa oyun .5, uzun 1.5
function kazan(son,win,kat,gun,rozet){puanOku();const e=sevNo(PUAN),n=(gun?25:son?Math.round((20+(win?OPT.diff==='zor'?50:30:0))*kat):0)+rozet*40;if(!n)return '';
  PUAN+=n;puanYaz();const y=sevNo(PUAN);seviyeCiz();return `+${n} puan`+(y>e?`\n⬆️ Seviye ${y}: ${unvan(y)}`+ODUL.filter(o=>o[0]>e&&o[0]<=y).map(o=>`\n🎁 ${odulAd(o)} açıldı, Ayarlar'dan seç`).join(''):'');}
function seviyeCiz(){const s=sevNo(PUAN),bas=ESIK(s),bit=ESIK(s+1),el=$('seviye'),sira=ODUL.find(o=>o[0]>s);
  el.querySelector('summary').innerHTML=`<b>${unvan(s)}</b> · Seviye ${s}<i><i style="width:${s===SON?100:(PUAN-bas)/(bit-bas)*100}%"></i></i><small>${s===SON?'En üst seviyedesin':`Sonraki seviyeye ${bit-PUAN} puan`}${sira?` · Seviye ${sira[0]}: ${odulAd(sira)}`:''}</small>`;
  el.querySelector('.odul').innerHTML=ODUL.map(o=>`<li class="${o[0]<=s?'var':''}">${resim(o[1],o[2])}<span><b>${odulAd(o)}</b><small>${o[0]<=s?'Açıldı':'🔒 Seviye '+o[0]}</small></span></li>`).join('');
  document.querySelectorAll('.secim').forEach(g=>{const k=g.dataset.k;g.innerHTML=Object.keys(AD[k]).map(v=>{const l=kilit(k,v);
    return `<button type="button" data-v="${v}" class="${OPT[k]===v?'on':''}" ${l?`disabled aria-label="${AD[k][v]}, seviye ${l} olunca açılır"`:''}>${resim(k,v)}${l?'🔒 Sv. '+l:AD[k][v]}</button>`;}).join('');});}
const doku=v=>FELT[v][4]||DOKU,resim=(k,v)=>`<i class="res ${k}" style="background:${(k==='back'?arka(v)+' center/100% 100%':`${doku(v)},radial-gradient(${FELT[v][0]},${FELT[v][2]})`).replaceAll('"','&quot;')}"></i>`;
delete OPT.names; // eski sürümden kalan isimler
if(!(OPT.felt in FELT)||kilit('felt',OPT.felt))OPT.felt='yesil';if(!(OPT.back in BACK)||kilit('back',OPT.back))OPT.back='kirmizi';
if(!['yelpaze','iki','duz'].includes(OPT.hand))OPT.hand='yelpaze';if(OPT.laf!=='kapali')OPT.laf='acik';
const sleep=ms=>new Promise(r=>setTimeout(r,ms*SPD[OPT.spd]));

// ---- ses: dosya yok, tarayıcı sesi kendisi üretir ----
let AC=null,muted=false;try{muted=localStorage.getItem('batak-mute')==='1';}catch{}
function tone(f,t,d,type='sine',vol=.15){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d);}
// gerçek kart kayıtları: Kenney Casino Audio (CC0, kenney.nl), 22050 Hz 16 bit
const SES={};
function kart(tur,t,vol,hiz=1){ // t: sesin en güçlü anı; her seferinde başka kayıt, az farklı hız
  if(!window.KAYIT)return; // sesler/kart.js henüz inmedi
  const l=SES[tur]??=KAYIT[tur].map(x=>{const d=new Int16Array(Uint8Array.from(atob(x),c=>c.charCodeAt(0)).buffer),b=AC.createBuffer(1,d.length,22050),f=b.getChannelData(0);
    let en=0;d.forEach((v,i)=>{f[i]=v/32768;if(Math.abs(v)>Math.abs(d[en]))en=i;});return {b,en:en/22050};});
  let i=Math.random()*(l.length-1)|0;if(i>=l.son)i++;l.son=i; // aynı kayıt art arda gelmesin
  const s=AC.createBufferSource(),g=AC.createGain(),r=hiz*(.94+Math.random()*.12);s.buffer=l[i].b;s.playbackRate.value=r;g.gain.value=vol;
  s.connect(g).connect(AC.destination);s.start(Math.max(AC.currentTime,t-l[i].en/r));}
function sesAc(){try{AC=AC||new AudioContext();if(AC.state!=='running')AC.resume();return AC;}catch{}}
function sfx(k,n=13){if(muted||!sesAc())return;const t=AC.currentTime,v=SPD[OPT.spd];
  if(k==='card'){kart('kay',t+.05,.35);kart('koy',t+.3*v,.8);} // elden çıkış, masaya iniş
  else if(k==='deal')for(let i=0;i<n;i++)kart('kay',t+.05+i*.05*v,.4);
  else if(k==='trump'){kart('kay',t+.05,.35);kart('koy',t+.3*v,1,.8);tone(95,t+.3*v,.2,'triangle',.22);}
  else if(k==='topla')kart('topla',t+.6*v,.6);
  else if(k==='win'){tone(660,t,.15);tone(880,t+.1,.25);}
  else if(k==='turn')tone(990,t,.12,'sine',.07);
  else if(k==='end')[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.12,.35));
  else if(k==='fail')[392,330,262].forEach((f,i)=>tone(f,t+i*.15,.4,'triangle',.12));}
const muteBtn=$('mute');muteBtn.textContent=muted?'🔇':'🔊';
// bot lafları hazır kayıt (sesler/, Supertonic 3 ile üretildi): e = erkek, k = kadın, her dosyada LAF'taki sırayla 18 laf
// LAF değişirse kayıtlar da yeniden üretilmeli. Değerler: [başlangıç, süre] saniye
const YER={"e0":[[0.2,0.72],[1.17,0.51],[1.93,0.92],[3.1,0.65],[4.01,0.93],[5.19,1.03],[6.47,0.88],[7.61,0.99],[8.85,0.83],[9.93,1.01],[11.19,0.78],[12.22,0.76],[13.22,0.97],[14.45,1.26],[15.96,1.12],[17.33,0.83],[18.41,0.91],[19.57,0.85]],"e1":[[0.2,0.71],[1.16,0.56],[1.97,0.85],[3.07,0.56],[3.88,0.83],[4.96,0.95],[6.16,0.69],[7.1,0.95],[8.29,0.72],[9.26,0.86],[10.38,0.65],[11.27,0.71],[12.24,0.82],[13.31,1.22],[14.78,1.04],[16.07,1.07],[17.39,0.84],[18.49,0.8]],"e2":[[0.2,0.64],[1.09,0.53],[1.88,0.73],[2.86,0.67],[3.78,0.89],[4.92,0.91],[6.08,0.79],[7.12,0.8],[8.17,0.74],[9.16,0.92],[10.33,0.62],[11.2,0.72],[12.18,0.84],[13.27,1.16],[14.68,1.03],[15.97,0.99],[17.2,0.74],[18.19,0.77]],"k0":[[0.2,0.74],[1.19,0.58],[2.01,0.81],[3.07,0.68],[4.0,0.74],[4.98,0.89],[6.12,0.87],[7.24,0.98],[8.47,0.84],[9.56,0.97],[10.79,0.7],[11.73,0.78],[12.76,0.83],[13.84,1.35],[15.44,1.08],[16.77,0.99],[18.01,0.81],[19.07,0.88]],"k1":[[0.2,0.65],[1.1,0.52],[1.87,0.84],[2.97,0.59],[3.8,0.84],[4.89,0.91],[6.05,0.78],[7.07,0.87],[8.2,0.72],[9.16,0.92],[10.33,0.66],[11.24,0.69],[12.17,0.78],[13.21,1.17],[14.63,1.04],[15.92,0.84],[17.01,0.74],[18.0,0.89]],"k2":[[0.2,0.76],[1.21,0.63],[2.09,0.81],[3.14,0.58],[3.98,0.93],[5.15,0.83],[6.23,0.85],[7.33,1.01],[8.59,0.85],[9.69,1.03],[10.96,0.62],[11.83,0.81],[12.9,0.77],[13.92,1.13],[15.3,1.0],[16.55,0.95],[17.75,0.87],[18.87,0.88]],"b-e0":[[0.2,1.18],[1.63,1.17],[3.05,1.34],[4.64,1.13],[6.02,1.19],[7.46,1.2],[8.91,1.36],[10.52,0.98],[11.75,1.14],[13.14,1.39]],"b-e1":[[0.2,1.04],[1.49,1.13],[2.87,1.02],[4.14,1.13],[5.52,1.03],[6.79,1.11],[8.15,1.28],[9.68,0.92],[10.84,1.21],[12.3,1.38]],"b-e2":[[0.2,1.08],[1.53,1.05],[2.83,1.03],[4.1,1.06],[5.42,0.99],[6.66,1.02],[7.93,1.15],[9.34,0.99],[10.58,1.1],[11.92,1.26]],"b-k0":[[0.2,1.11],[1.56,1.11],[2.92,1.22],[4.39,1.14],[5.78,1.02],[7.05,1.08],[8.37,1.27],[9.9,0.96],[11.1,1.25],[12.61,1.24]],"b-k1":[[0.2,1.06],[1.51,1.19],[2.95,1.16],[4.36,1.01],[5.62,1.05],[6.91,1.0],[8.16,1.07],[9.48,0.84],[10.58,1.18],[12.01,1.22]],"b-k2":[[0.2,1.1],[1.55,1.19],[2.99,1.18],[4.42,1.24],[5.91,1.16],[7.32,1.09],[8.66,1.25],[10.17,0.98],[11.4,1.15],[12.8,1.19]],"r-e0":[[0.2,1.26],[1.71,1.36],[3.32,1.3],[4.87,1.32],[6.45,1.44],[8.14,1.13],[9.51,0.99],[10.76,1.38],[12.38,1.2]],"r-e1":[[0.2,1.04],[1.49,1.46],[3.2,1.41],[4.86,1.12],[6.22,1.35],[7.82,1.1],[9.17,0.85],[10.27,1.22],[11.75,1.32]],"r-e2":[[0.2,1.05],[1.5,1.16],[2.91,1.08],[4.24,1.06],[5.55,1.09],[6.89,0.98],[8.12,0.87],[9.24,1.11],[10.6,1.15]],"r-k0":[[0.2,1.02],[1.47,1.39],[3.11,1.33],[4.69,1.28],[6.21,1.4],[7.86,1.1],[9.21,0.95],[10.41,1.19],[11.86,1.32]],"r-k1":[[0.2,1.1],[1.55,1.17],[2.97,1.19],[4.41,1.14],[5.8,1.28],[7.33,0.98],[8.56,0.94],[9.75,1.03],[11.03,1.12]],"r-k2":[[0.2,1.12],[1.57,1.24],[3.06,1.25],[4.56,1.19],[6.0,1.39],[7.64,1.03],[8.92,0.92],[10.09,1.1],[11.43,1.13]],"t-e0":[[0.2,1.14],[1.59,1.19],[3.03,1.44],[4.71,1.42],[6.38,1.36],[7.99,1.44],[9.69,1.16],[11.1,1.06],[12.41,1.26],[13.92,1.08],[15.25,1.19],[16.69,1.23]],"t-e1":[[0.2,1.0],[1.45,1.29],[3.0,1.43],[4.67,1.19],[6.11,1.28],[7.65,1.39],[9.29,1.14],[10.68,0.89],[11.81,1.2],[13.26,1.02],[14.53,0.99],[15.77,1.07]],"t-e2":[[0.2,0.95],[1.4,1.07],[2.72,1.5],[4.47,1.27],[5.99,1.13],[7.37,1.33],[8.95,0.99],[10.19,0.91],[11.35,1.1],[12.7,0.89],[13.84,0.95],[15.04,1.12]],"t-k0":[[0.2,1.01],[1.46,1.18],[2.88,1.5],[4.63,1.29],[6.17,1.23],[7.64,1.26],[9.15,1.21],[10.61,0.99],[11.86,1.14],[13.24,0.97],[14.46,1.08],[15.79,1.15]],"t-k1":[[0.2,0.93],[1.38,1.08],[2.72,1.32],[4.29,1.24],[5.78,1.23],[7.27,1.25],[8.76,1.14],[10.15,0.94],[11.34,1.12],[12.71,0.98],[13.94,0.99],[15.18,1.1]],"t-k2":[[0.2,1.08],[1.53,1.2],[2.98,1.34],[4.56,1.46],[6.27,1.27],[7.79,1.13],[9.17,1.21],[10.63,0.97],[11.85,1.15],[13.25,1.08],[14.58,1.17],[16.0,1.1]]};
Object.assign(YER,{"p-e0":[[0.2,0.96],[1.41,1.06],[2.72,1.22],[4.18,1.14],[5.58,1.35],[7.18,1.23],[8.66,0.98],[9.89,1.35],[11.49,1.18]],"p-e1":[[0.2,0.93],[1.38,0.97],[2.6,1.12],[3.97,1.1],[5.32,1.2],[6.77,1.25],[8.27,1.01],[9.53,1.21],[10.99,1.07]],"p-e2":[[0.2,0.92],[1.37,0.85],[2.46,1.1],[3.81,1.05],[5.11,1.21],[6.57,1.15],[7.97,0.97],[9.19,1.14],[10.58,0.99]],"p-k0":[[0.2,1.01],[1.46,1.04],[2.75,1.17],[4.17,1.25],[5.66,1.29],[7.2,1.29],[8.74,0.93],[9.92,1.39],[11.56,1.15]],"p-k1":[[0.2,0.93],[1.38,0.91],[2.54,1.03],[3.82,1.1],[5.16,1.22],[6.63,1.14],[8.02,0.93],[9.2,1.12],[10.57,0.99]],"p-k2":[[0.2,0.97],[1.42,0.96],[2.62,1.08],[3.96,1.24],[5.45,1.27],[6.97,1.27],[8.48,0.94],[9.67,1.35],[11.26,0.96]]}); // Pişti lafları (LAFP), ayrı dosyalarda
Object.assign(YER,{"l-e0":[[0.2,1.01],[1.46,1.33],[3.04,1.17],[4.46,1.31],[6.02,1.29],[7.56,1.02],[8.83,1.24],[10.32,1.28],[11.85,0.98],[13.08,1.25],[14.57,1.28],[16.1,1.31]],"l-e1":[[0.2,0.83],[1.28,1.24],[2.77,1.11],[4.12,1.26],[5.64,1.16],[7.05,0.99],[8.28,1.05],[9.58,1.15],[10.98,0.97],[12.2,0.97],[13.42,1.2],[14.87,1.38]],"l-e2":[[0.2,0.94],[1.39,1.11],[2.75,0.98],[3.98,1.11],[5.34,1.15],[6.74,0.88],[7.87,0.95],[9.07,1.12],[10.44,0.86],[11.55,1.12],[12.92,1.1],[14.26,1.25]],"l-k0":[[0.2,0.97],[1.42,1.22],[2.89,1.05],[4.19,1.15],[5.59,1.18],[7.02,0.99],[8.26,1.12],[9.63,1.14],[11.02,0.99],[12.27,1.14],[13.66,1.24],[15.15,1.28]],"l-k1":[[0.2,0.85],[1.3,1.09],[2.64,1.01],[3.89,1.05],[5.2,1.2],[6.64,0.87],[7.76,0.96],[8.97,1.1],[10.32,0.99],[11.56,1.01],[12.82,1.21],[14.28,1.25]],"l-k2":[[0.2,0.84],[1.29,1.19],[2.73,0.98],[3.95,1.01],[5.22,1.18],[6.65,1.02],[7.91,1.04],[9.21,1.11],[10.57,0.96],[11.78,1.17],[13.2,1.19],[14.64,1.28]]}); // 51 lafları (LAFL)
Object.assign(YER,{"o-e0":[[0.2,1.11],[1.56,1.21],[3.03,1.32],[4.6,1.16],[6.01,1.23],[7.49,1.28],[9.02,1.06],[10.34,1.25],[11.83,1.22]],"o-e1":[[0.2,1.06],[1.51,1.1],[2.86,1.28],[4.39,0.91],[5.55,1.08],[6.89,1.25],[8.39,1.09],[9.73,1.11],[11.08,1.27]],"o-e2":[[0.2,1.17],[1.62,1.08],[2.94,1.17],[4.36,0.96],[5.57,1.08],[6.91,1.16],[8.31,1.08],[9.65,1.07],[10.97,1.07]],"o-k0":[[0.2,1.13],[1.58,1.27],[3.1,1.22],[4.57,1.0],[5.82,1.08],[7.16,1.24],[8.65,1.0],[9.89,1.27],[11.41,1.29]],"o-k1":[[0.2,1.08],[1.53,1.06],[2.84,1.14],[4.23,1.08],[5.56,1.08],[6.88,1.13],[8.27,0.99],[9.51,1.16],[10.92,1.1]],"o-k2":[[0.2,1.19],[1.64,1.14],[3.03,1.24],[4.51,1.16],[5.92,1.11],[7.28,1.21],[8.74,1.15],[10.14,1.17],[11.56,1.14]]}); // Okey lafları (LAFO)
Object.assign(YER,{"y-e0":[[0.2,1.33],[1.78,1.42],[3.45,1.15],[4.85,1.33],[6.43,1.5],[8.18,1.13],[9.55,1.16],[10.96,1.32],[12.53,1.33],[14.11,1.38]],"y-e1":[[0.2,1.12],[1.57,1.49],[3.31,1.03],[4.59,1.09],[5.93,1.45],[7.63,1.06],[8.94,0.96],[10.15,1.29],[11.69,1.27],[13.22,1.29]],"y-e2":[[0.2,0.99],[1.44,1.49],[3.17,0.94],[4.36,1.08],[5.69,1.19],[7.13,0.99],[8.37,0.91],[9.53,1.18],[10.96,1.15],[12.36,1.26]],"y-k0":[[0.2,1.1],[1.55,1.41],[3.21,1.05],[4.51,1.08],[5.84,1.37],[7.46,1.15],[8.86,1.0],[10.1,1.28],[11.64,1.34],[13.23,1.42]],"y-k1":[[0.2,1.04],[1.49,1.41],[3.15,0.9],[4.3,1.19],[5.74,1.36],[7.35,1.12],[8.72,0.98],[9.95,1.25],[11.46,1.37],[13.07,1.22]],"y-k2":[[0.2,1.08],[1.53,1.36],[3.14,0.99],[4.38,1.13],[5.76,1.46],[7.46,1.04],[8.75,0.91],[9.91,1.32],[11.48,1.31],[13.04,1.28]]});
Object.assign(YER,{"d-e0":[[0.2,1.31],[1.76,1.08],[3.09,1.14],[4.48,1.06],[5.8,1.87],[7.92,1.51],[9.68,1.39],[11.33,1.3],[12.87,1.5],[14.62,1.5]],"d-e1":[[0.2,1.18],[1.63,1.12],[3.0,1.01],[4.26,1.06],[5.57,1.58],[7.4,1.28],[8.94,1.22],[10.4,1.3],[11.95,1.28],[13.48,1.25]],"d-e2":[[0.2,1.02],[1.47,0.98],[2.7,1.02],[3.96,0.96],[5.18,1.51],[6.93,1.3],[8.49,1.19],[9.93,1.12],[11.3,1.33],[12.88,1.34]],"d-k0":[[0.2,1.15],[1.6,1.15],[2.99,1.16],[4.4,1.0],[5.65,1.58],[7.48,1.51],[9.24,1.28],[10.77,1.3],[12.31,1.34],[13.91,1.33]],"d-k1":[[0.2,1.1],[1.55,0.99],[2.78,1.05],[4.08,0.98],[5.31,1.48],[7.05,1.33],[8.63,1.22],[10.1,1.25],[11.6,1.29],[13.14,1.25]],"d-k2":[[0.2,1.13],[1.58,1.1],[2.93,1.15],[4.33,1.03],[5.61,1.56],[7.42,1.38],[9.04,1.29],[10.58,1.31],[12.14,1.43],[13.81,1.33]]}); // Dost Kazığı lafları (LAFD)
Object.assign(YER,{"m-e0":[[0.2,1.18],[1.63,1.31],[3.19,1.53],[4.97,1.4],[6.62,1.66],[8.53,1.84],[10.62,1.22],[12.09,1.27],[13.61,1.51],[15.37,1.23]],"m-e1":[[0.2,1.14],[1.59,1.17],[3.01,1.48],[4.74,1.4],[6.39,1.47],[8.11,1.76],[10.12,1.26],[11.63,1.12],[13.0,1.35],[14.6,1.14]],"m-e2":[[0.2,1.1],[1.55,1.12],[2.92,1.29],[4.46,1.32],[6.03,1.39],[7.66,1.71],[9.62,1.17],[11.04,0.98],[12.27,1.3],[13.81,1.07]],"m-k0":[[0.2,1.18],[1.63,1.16],[3.04,1.42],[4.72,1.49],[6.46,1.5],[8.21,1.84],[10.3,1.16],[11.71,1.16],[13.12,1.4],[14.77,1.16]],"m-k1":[[0.2,1.14],[1.59,1.14],[2.98,1.43],[4.67,1.35],[6.26,1.3],[7.82,1.67],[9.74,1.15],[11.13,1.05],[12.43,1.33],[14.01,1.13]],"m-k2":[[0.2,1.15],[1.6,1.06],[2.91,1.32],[4.48,1.45],[6.18,1.58],[8.01,1.66],[9.92,1.06],[11.23,1.1],[12.57,1.49],[14.32,1.2]]}); // Dama lafları (LAFM)
const KADIN=['Ayşe','Derya','Elif','Fatma','Leyla','Nazlı','Selin','Zeynep'];
const KSUR='.mp3?4'; // kayıtlar değişince sayı artar, yoksa telefon eski sesi çalar
const KON={};let konusan=null;
// masadaki üç bot hep farklı ses alır: aynı cinsiyettekiler sırayla 0, 1, 2
const sesi=p=>{const k=n=>KADIN.includes(n),ad=G.names[p-1];return (k(ad)?'k':'e')+G.names.slice(0,p-1).filter(n=>k(n)===k(ad)).length;};
const yukle=v=>KON[v]??=fetch('sesler/'+v+KSUR).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>AC.decodeAudioData(b)).catch(()=>{delete KON[v];}); // inmezse yazı yeter
async function oku(p,t){if(muted||!sesAc())return;const on=Object.keys(LAFLAR).find(x=>Object.values(LAFLAR[x]).flat().includes(t)),v=on+sesi(p),t0=Date.now(),b=await yukle(v);
  if(!b||muted||Date.now()-t0>1500)return;const [bas,sure]=YER[v][Object.values(LAFLAR[on]).flat().indexOf(t)];
  konusan=AC.createBufferSource();konusan.buffer=b;konusan.connect(AC.destination);konusan.start(0,bas-.04,sure+.12);}
muteBtn.onclick=()=>{muted=!muted;if(muted)konusan?.stop();muteBtn.textContent=muted?'🔇':'🔊';try{localStorage.setItem('batak-mute',muted?'1':'0');}catch{}};

// botlar her yeni oyunda rastgele isim alır; isimler kayıtta durur, devam edince değişmez
const NAMES=['Ahmet','Ayşe','Burak','Cem','Derya','Elif','Emre','Fatma','Hakan','Kemal','Leyla','Mehmet','Murat','Nazlı','Orhan','Selin','Serkan','Zeynep'];
const pickNames=(rnd=Math.random)=>{const a=[...NAMES];return [0,1,2].map(()=>a.splice(rnd()*a.length|0,1)[0]);};

function deck(rnd=Math.random){const d=[];for(let s=0;s<4;s++)for(let r=2;r<=14;r++)d.push({s,r});
  for(let i=d.length-1;i>0;i--){const j=rnd()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]];}return d;}

// ---- bot lafları: oyunu bekletmez, seyrek çıkar ----
const LAF={cak:['Koz bende!','Çaktım!','Kozum vardı.'],aldim:['Bu el benim.','Alırım ben bunu.','Var bir bildiğim.'],aferin:['Güzel oynadın.','Bunu beklemiyordum.','Çok iyi attın.'],
  es:['Helal olsun eşim.','Böyle devam!','Güzel aldın.'],battin:['Bu elde battın.','O söz tutmaz artık.','Fazla söz verdin.'],battim:['Eyvah, battım.','Olmadı bu el.','Hesap tutmadı.']};
const LAFP={yaptim:['Ben pişti yaptım.','Buna pişti derler.','İşte pişti böyle olur.'],yedim:['Bana pişti yaptın ya.','Nereden buldun o kartı?','O pişti canımı yaktı.'],topla:['Hepsini topladım.','Yerdekiler benim oldu.'],vale:['Vale işe yaradı.']}; // yalnız Pişti
const LAFB={blof:['Hiç inanmadım buna.','Aç bakalım kartları.','Yalan söylüyorsun sen.'],yakala:['Yakaladım seni işte!'],dogru:['Doğru söylemiştim ben.','Bana güvenmiyor musun?'],yandim:['Eyvah, yakalandım yine.','Bu sefer tutmadı.'],az:['Az kaldı, bitiriyorum.'],bitti:['Bu kartlar benden gitti.']};
const LAFR={kYedim:['Bunu hiç istemiyordum.','Elimde patladı bu kart.'],kVerdim:['Al bunu, sana gelsin.','Bu kart sana yakışır.','Sonunda kurtuldum ondan.'],kRifki:['Rıfkı sana geldi.'],kKoz:['Kozu ben seçtim.','Bu eller benim olacak.'],kTemiz:['Bu elden temiz çıktım.']};
const LAFT={tKir:['Bir pulun daha gitti.','Açık pul bırakma bana.','Kapımdan geçemezsin artık.'],tKirildi:['Canımı yaktın gerçekten.','Bunun acısını çıkarırım.','Beni yine başa gönderdin.'],tCift:['Şansım açıldı bugün.'],tGele:['Yine boş geçtim.','Zar hiç gelmiyor bana.'],tGuzel:['Güzel zar attın.'],tBitti:['Bu parti benim oldu.'],tMars:['Hiç pul toplayamadın.']};
const LAFL={lAc:['Ben elimi açtım.','Barajı çoktan geçtim.','Açıyorum, hazır olun.'],lBitti:['Bütün kartlarım bitti.'],lElden:['Elden bitirdim bu eli.'],lIsle:['Buraya tam oturdu.'],lAl:['Tam bunu bekliyordum.','Bana lazımdı bu kart.'],lAcama:['Bir türlü açamadım.','Hiç kart gelmedi bana.'],lAz:['Elimde az kart kaldı.','Bitirmeme çok az kaldı.']}; // yalnız 51
const LAFO={oBitti:['Taşlarım tamam, bitti.'],oAl:['Bu taş bana lazımdı.','Tam aradığım taş geldi.'],oTek:['Tek taş bekliyorum.','Elim çok güzel oldu.'],oGoster:['Gösterge taşı bende.'],oKayip:['Taş hiç gelmedi bana.','Bir taşım eksik kaldı.'],oAt:['Bu taş sana yaramaz.']}; // yalnız Okey
const LAFY={yAc:['Yüz biri geçtim bile.','Açtım, sıra sizde artık.'],yCift:['Ben çifte gidiyorum.'],yBitti:['Son taşımı da attım.'],yElden:['Tek seferde bitirdim işte.'],yIsle:['Bu taş buraya işler.'],yAl:['Tam da bunu arıyordum.'],yCeza:['Eyvah, ceza yedim yine.'],yEs:['Ortak, sana güveniyorum.'],yAz:['Az taşım kaldı, dikkat.']}; // yalnız 101
const LAFD={dVer:['Bu oyunda dostluk yok.','Bunu sana ayırmıştım.','Kusura bakma dostum.'],dYedi:['Yine bana mı geldi?','Bunun acısını çıkarırım senden.'],dKurtul:['Önümü temizledim sonunda.'],dUc:['Üçlüler hep beni buluyor.'],dIsle:['Bir tane de benden olsun.'],dKilit:['Hepsi sende kaldı artık.'],dTemiz:['Bu elden tertemiz çıktım.']}; // yalnız Dost Kazığı
const LAFM={mAl:['Bir taş daha topladım.','Bunu almak zorundaydım.','Taşın gitti, geçmiş olsun.'],mCok:['Peş peşe topladım hepsini.','Tuzağa düştün galiba dostum.','Taşların azalıyor, haberin olsun.'],mDama:['Dama oldum, dikkat et.'],mVerdi:['Bunu hiç görmemiştim.'],mYenildi:['İyi oynadın, kabul ediyorum.'],mBitti:['Bu oyunu ben kazandım.']}; // yalnız Dama
const LAFLAR={'':LAF,'p-':LAFP,'b-':LAFB,'r-':LAFR,'t-':LAFT,'l-':LAFL,'o-':LAFO,'y-':LAFY,'d-':LAFD,'m-':LAFM}; // önek: ses dosyasının adı
function say(p,k,olasilik=.4){if(!p||OPT.laf==='kapali'||Math.random()>olasilik||Date.now()-(G.sayAt||0)<Math.max(3500,4000*SPD[OPT.spd]))return; // laf yarıda kesilmesin
  G.sayAt=Date.now();const el=document.createElement('div');el.className='laf';el.setAttribute('aria-hidden','true');const l=Object.values(LAFLAR).find(x=>x[k])[k];el.textContent=l[Math.random()*l.length|0];
  oku(p,el.textContent);$('s'+p).appendChild(el);sleep(2400).then(()=>el.remove());}

// ---- günün eli ----
// günün eli: aynı yazıdan (tarih) hep aynı rastgele sayılar çıkar (mulberry32)
function rng(t){let a=0;for(const x of t)a=Math.imul(a^x.charCodeAt(),0x9E3779B1)>>>0;
  return ()=>{a=a+0x6D2B79F5|0;let v=Math.imul(a^a>>>15,1|a);v=v+Math.imul(v^v>>>7,61|v)^v;return ((v^v>>>14)>>>0)/4294967296;};}
const dayKey=()=>{const d=new Date(),i=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${i(d.getMonth()+1)}-${i(d.getDate())}`;};
const dayText=k=>new Date(k+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
async function paylas(t){if(navigator.share)return navigator.share({text:t}).catch(()=>{}); // vazgeçince de hata verir
  try{await navigator.clipboard.writeText(t);alert('Sonucun kopyalandı, istediğin yere yapıştırabilirsin.');}catch{prompt('Sonucunu buradan kopyala:',t);}}

const ek=p=>p?'':'n'; // "Ayşe aldı", "Sen aldın"
const msg=t=>$('msg').textContent=t;

// ---- ekran ----
function cardEl(c){const d=document.createElement('div');d.className='c'+(c.s===1||c.s===2?' red':'');
  d.innerHTML=artSVG(c);
  return d;}
// Kart 240×336 birim, ortası (0,0). Dizilim gerçek desteden: üst yarıdaki semboller [x,y], alt yarı 180° döndürülmüş kopyası
const PIPS=(()=>{const T=-100.5,L=-52.5,Q=52.5,a=[[L,T],[Q,T]],t=[...a,[L,-33.5],[Q,-33.5]];
  return {2:[[0,T]],3:[[0,T]],4:a,5:a,6:a,7:a,8:[...a,[0,-50.25]],9:t,10:[...t,[0,-67]]};})();
const MIDPIPS={3:[[0,0]],5:[[0,0]],6:[[-52.5,0],[52.5,0]],7:[[-52.5,0],[52.5,0],[0,-50.25]],8:[[-52.5,0],[52.5,0]],9:[[0,0]]};
function artSVG(c){const pip=(x,y,z,a='')=>`<use href="#p${c.s}" x="${x-z/2}" y="${y-z/2}" width="${z}" height="${z}" ${a}/>`;
  const twice=x=>x+`<g transform="rotate(180)">${x}</g>`;
  const ix=`<use href="#n${c.r}" x="-123" y="-160" width="48" height="48" fill="none" class="ix" stroke="currentColor" stroke-linecap="square" stroke-miterlimit="1.5"/>`+pip(-99,-93,26);
  const body=c.r===14?(c.s?pip(0,0,80):pip(0,0,137,'stroke="currentColor" stroke-width="100" stroke-dasharray="100,100" stroke-linecap="round"')+pip(0,0,137,'stroke="#fff" stroke-width="50"')+pip(0,0,137))
    :c.r>10?`<image href="kartlar/${c.s}${c.r}.svg" x="-82.4" y="-130.4" width="164.8" height="260.8" preserveAspectRatio="none"/>`+twice(pip([13,11].includes(c.r)&&c.s===0||c.r===13||c.s===1&&c.r===12?-60:60,-106,42))
    :twice(PIPS[c.r].map(([x,y])=>pip(x,y,58)).join(''))+(MIDPIPS[c.r]||[]).map(([x,y])=>pip(x,y,58)).join('');
  // köşe yazısı dört köşede: üst üste dururken sol alt da okunur
  return `<svg class="art" viewBox="-120 -168 240 336" fill="currentColor" aria-hidden="true">${body}${twice(ix+`<g transform="translate(198)">${ix}</g>`)}</svg>`;}

[[0,14],[1,13],[2,12],[3,11],[0,10]].forEach(([s,r],i)=>{const el=cardEl({s,r});
  el.style.setProperty('--r',(i-2)*12+'deg');el.style.setProperty('--i',i);$('fan').appendChild(el);});
// "Nasıl oynanır" penceresi: data-k="Yerde:1-10;Elinde:1-12* 0-3" kart örneği çizer (renk-sayı, * atılacak veya alan kart)
document.querySelectorAll('.ornek').forEach(e=>{e.setAttribute('role','img');const ad=[];
  e.dataset.k.split(';').forEach(g=>{const [b,k]=g.split(':'),d=document.createElement('div');d.innerHTML=`<small>${b}</small>`;
    ad.push(b+': '+k.split(' ').map(x=>{const [s,r]=x.split('-').map(y=>parseInt(y)),el=cardEl({s,r});if(x.endsWith('*'))el.classList.add('iyi');d.append(el);return SN[s]+' '+(RN[r]||r);}).join(', '));e.append(d);});
  e.setAttribute('aria-label',ad.join('. '));});
document.querySelectorAll('.nasilAc').forEach(b=>b.onclick=()=>{$('ayar').close();document.querySelectorAll('#nasil details').forEach(d=>d.open=d.dataset.m===G.mode);$('nasil').showModal();$('nasil').scrollTop=0;});
if($('nasil'))$('nasil').onclick=e=>{if(e.target===$('nasil'))$('nasil').close();};
function syncOpts(){document.querySelectorAll('.seg').forEach(s=>s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',OPT[s.dataset.k]===b.dataset.v)));
  const css=(k,v)=>document.documentElement.style.setProperty(k,v);css('--spd',SPD[OPT.spd]);
  FELT[OPT.felt].slice(0,4).forEach((c,i)=>css('--felt'+['0','','2','3'][i],c));css('--doku',doku(OPT.felt));css('--back',arka(OPT.back));
  document.querySelector('meta[name=theme-color]').content=FELT[OPT.felt][3];
  try{localStorage.setItem('batak-opt',JSON.stringify(OPT));}catch{}}
document.querySelectorAll('.seg button').forEach(b=>b.type='button');
document.querySelectorAll('.seg').forEach(s=>s.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;OPT[s.dataset.k]=b.dataset.v;syncOpts();render();});
// oyunun uzunluğu: − ve + ile ya da sayıya dokunup yazarak; data-tam: yalnız bu sayının katları olur
const elKat=n=>Math.max(.2,(n-1)/4); // seviye puanı: 5 el tam, 3 el yarım
document.querySelectorAll('.sayi').forEach(s=>{const {k,def}=s.dataset,[mn,mx,ad,tam]=['min','max','adim','tam'].map(x=>+s.dataset[x]||1),etiket=s.previousSibling.textContent;
  s.innerHTML=`<button type="button" aria-label="${etiket}: azalt">−</button><input type="text" inputmode="numeric" maxlength="4" aria-label="${etiket}"><button type="button" aria-label="${etiket}: artır">+</button>`;
  const [az,i,cok]=s.children,koy=v=>{v=Math.min(mx,Math.max(mn,Math.round((v>0?v:+def)/tam)*tam));OPT[k]=''+v;i.value=v;az.disabled=v<=mn;cok.disabled=v>=mx;},degis=v=>{koy(v);syncOpts();};
  koy(+OPT[k]);i.onfocus=()=>i.select();i.onchange=()=>degis(/^\d+$/.test(i.value.trim())?+i.value||mn:+OPT[k]);i.onkeydown=e=>{if(e.key==='Enter')i.blur();};
  for(const [b,y] of [[az,-ad],[cok,ad]]){let t;const dur=()=>clearTimeout(t),git=ms=>{t=setTimeout(()=>{if(b.disabled)return;degis(+OPT[k]+y);git(90);},ms);}; // basılı tutunca hızlı gider
    b.onclick=()=>degis(+OPT[k]+y);b.onpointerdown=()=>{dur();git(450);};b.onpointerup=b.onpointerleave=b.onpointercancel=dur;b.oncontextmenu=e=>e.preventDefault();}});
$('resume').insertAdjacentHTML('beforebegin',`<details id="seviye"><summary></summary><p>Oyun bitirmek 20 puan, kazanmak 30 daha (zorda 50), Günün Eli 25, yeni rozet 40. Oyun uzadıkça puan artar, kısaldıkça azalır. Bütün oyunlar aynı seviyeye yazar.</p><ul class="odul"></ul><p>Telefon değiştirirken ya da uygulamayı yeniden kurarken ilerlemeni kodla taşıyabilirsin.</p><button id="kodAl">Kodu kopyala</button><button id="kodVer">Kod yapıştır</button></details>`);
// ilerlemeyi taşıma: yarım kalan oyun dışında saklananlar tek satır koda çevrilir
const TASI=['oyun-puan','batak-stat','batak-rozet','batak-gun','pisti-stat','pisti-rozet','pisti-gun','blof-stat','blof-rozet','blof-gun','king-stat','king-rozet','king-gun','tavla-stat','tavla-rozet','tavla-gun','elli-stat','elli-rozet','elli-gun','okey-stat','okey-rozet','okey-gun','yuzbir-stat','yuzbir-rozet','yuzbir-gun','dost-stat','dost-rozet','dost-gun','dama-stat','dama-rozet','dama-gun','batak-opt'];
$('kodAl').onclick=async()=>{const v={};for(const k of TASI)try{const x=JSON.parse(localStorage.getItem(k));if(x!==null)v[k]=x;}catch{}
  const t=btoa(JSON.stringify(v));try{await navigator.clipboard.writeText(t);alert('Kod kopyalandı. Yeni yerde "Kod yapıştır"a basıp yapıştır.');}catch{prompt('Kodu buradan kopyala:',t);}};
$('kodVer').onclick=()=>{const t=prompt('Kopyaladığın kodu yapıştır:');if(!t)return;let v;
  try{v=JSON.parse(atob(t.trim()));if(!(v['oyun-puan']>=0)||/[<>&"']/.test(Object.values(v).map(function f(x){return x&&typeof x==='object'?Object.entries(x).flat().map(f).join():x;}).join()))throw 0;}catch{return alert('Bu kod okunamadı. Baştan sona kopyaladığından emin ol.');} // başkasından gelen kod sayfaya HTML sokamasın
  if(!confirm(`Bu cihazdaki seviye, istatistik ve rozetlerin yerine koddakiler (seviye ${sevNo(v['oyun-puan'])}) gelecek. Devam edilsin mi?`))return;
  try{for(const k of TASI)if(k in v)localStorage.setItem(k,JSON.stringify(v[k]));else localStorage.removeItem(k);}catch{}location.reload();};
seviyeCiz();syncOpts();

const bekle=ms=>new Promise(r=>setTimeout(r,ms));
// adım adım yükleme: önce ekran, sonra kart sesleri, resimli kartlar, en son internetsiz kopya; hepsi tek tek iner
(async()=>{if(document.readyState!=='complete')await new Promise(r=>addEventListener('load',r,{once:true}));
  await bekle(300);await new Promise(r=>{const e=document.createElement('script');e.src='sesler/kart.js';e.onload=e.onerror=r;document.head.append(e);});
  for(const s of [0,1,2,3])for(const r of [11,12,13]){const m=new Image();m.src=`kartlar/${s}${r}.svg`;await m.decode().catch(()=>{});await bekle(60);}
  if(!('serviceWorker' in navigator)||location.protocol==='file:')return;
  await bekle(1500);await navigator.serviceWorker.register('sw.js').catch(()=>{});await navigator.serviceWorker.ready;
  const oz=/pisti/.test(location.pathname)?'p-':/blof/.test(location.pathname)?'b-':/king/.test(location.pathname)?'r-':/tavla/.test(location.pathname)?'t-':/elli/.test(location.pathname)?'l-':/okey/.test(location.pathname)?'o-':/yuzbir/.test(location.pathname)?'y-':/dost/.test(location.pathname)?'d-':/dama/.test(location.pathname)?'m-':''; // her sayfada yalnızca o oyunun sesleri iner, sonra Batak'ınkiler
  for(const v of Object.keys(YER).filter(v=>v[1]!=='-'||oz&&v.startsWith(oz)).sort((a,b)=>(b[1]==='-')-(a[1]==='-'))){await bekle(2000);if(!await caches.match('sesler/'+v+KSUR))await fetch('sesler/'+v+KSUR).then(r=>r.blob()).catch(()=>{});}
})();

// ana ekrandan açılan uygulama günlerce bellekte kalabiliyor: ana sayfadayken geri dönülünce yeni sürüm alınır
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&performance.now()>6e5&&navigator.onLine&&!$('intro').hidden&&!document.querySelector('dialog[open]'))location.reload();});
