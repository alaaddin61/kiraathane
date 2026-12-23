// Batak ve Pişti'nin ortak kısmı: kart çizimi, sesler, bot konuşmaları, ayarlar, adım adım yükleme.
// Değişince index.html, pisti.html ve sw.js içindeki "ortak.js?3" sayısı artırılır, yoksa telefon eskisini kullanır.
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
delete OPT.names; // eski sürümden kalan isimler
if(!(OPT.felt in FELT))OPT.felt='yesil';if(!(OPT.back in BACK))OPT.back='kirmizi';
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
const YER={"e0":[[0.2,0.72],[1.17,0.51],[1.93,0.92],[3.1,0.65],[4.01,0.93],[5.19,1.03],[6.47,0.88],[7.61,0.99],[8.85,0.83],[9.93,1.01],[11.19,0.78],[12.22,0.76],[13.22,0.97],[14.45,1.26],[15.96,1.12],[17.33,0.83],[18.41,0.91],[19.57,0.85]],"e1":[[0.2,0.71],[1.16,0.56],[1.97,0.85],[3.07,0.56],[3.88,0.83],[4.96,0.95],[6.16,0.69],[7.1,0.95],[8.29,0.72],[9.26,0.86],[10.38,0.65],[11.27,0.71],[12.24,0.82],[13.31,1.22],[14.78,1.04],[16.07,1.07],[17.39,0.84],[18.49,0.8]],"e2":[[0.2,0.64],[1.09,0.53],[1.88,0.73],[2.86,0.67],[3.78,0.89],[4.92,0.91],[6.08,0.79],[7.12,0.8],[8.17,0.74],[9.16,0.92],[10.33,0.62],[11.2,0.72],[12.18,0.84],[13.27,1.16],[14.68,1.03],[15.97,0.99],[17.2,0.74],[18.19,0.77]],"k0":[[0.2,0.74],[1.19,0.58],[2.01,0.81],[3.07,0.68],[4.0,0.74],[4.98,0.89],[6.12,0.87],[7.24,0.98],[8.47,0.84],[9.56,0.97],[10.79,0.7],[11.73,0.78],[12.76,0.83],[13.84,1.35],[15.44,1.08],[16.77,0.99],[18.01,0.81],[19.07,0.88]],"k1":[[0.2,0.65],[1.1,0.52],[1.87,0.84],[2.97,0.59],[3.8,0.84],[4.89,0.91],[6.05,0.78],[7.07,0.87],[8.2,0.72],[9.16,0.92],[10.33,0.66],[11.24,0.69],[12.17,0.78],[13.21,1.17],[14.63,1.04],[15.92,0.84],[17.01,0.74],[18.0,0.89]],"k2":[[0.2,0.76],[1.21,0.63],[2.09,0.81],[3.14,0.58],[3.98,0.93],[5.15,0.83],[6.23,0.85],[7.33,1.01],[8.59,0.85],[9.69,1.03],[10.96,0.62],[11.83,0.81],[12.9,0.77],[13.92,1.13],[15.3,1.0],[16.55,0.95],[17.75,0.87],[18.87,0.88]]};
Object.assign(YER,{"p-e0":[[0.2,0.96],[1.41,1.06],[2.72,1.22],[4.18,1.14],[5.58,1.35],[7.18,1.23],[8.66,0.98],[9.89,1.35],[11.49,1.18]],"p-e1":[[0.2,0.93],[1.38,0.97],[2.6,1.12],[3.97,1.1],[5.32,1.2],[6.77,1.25],[8.27,1.01],[9.53,1.21],[10.99,1.07]],"p-e2":[[0.2,0.92],[1.37,0.85],[2.46,1.1],[3.81,1.05],[5.11,1.21],[6.57,1.15],[7.97,0.97],[9.19,1.14],[10.58,0.99]],"p-k0":[[0.2,1.01],[1.46,1.04],[2.75,1.17],[4.17,1.25],[5.66,1.29],[7.2,1.29],[8.74,0.93],[9.92,1.39],[11.56,1.15]],"p-k1":[[0.2,0.93],[1.38,0.91],[2.54,1.03],[3.82,1.1],[5.16,1.22],[6.63,1.14],[8.02,0.93],[9.2,1.12],[10.57,0.99]],"p-k2":[[0.2,0.97],[1.42,0.96],[2.62,1.08],[3.96,1.24],[5.45,1.27],[6.97,1.27],[8.48,0.94],[9.67,1.35],[11.26,0.96]]}); // Pişti lafları (LAFP), ayrı dosyalarda
const KADIN=['Ayşe','Derya','Elif','Fatma','Leyla','Nazlı','Selin','Zeynep'];
const KSUR='.mp3?4'; // kayıtlar değişince sayı artar, yoksa telefon eski sesi çalar
const KON={};let konusan=null;
// masadaki üç bot hep farklı ses alır: aynı cinsiyettekiler sırayla 0, 1, 2
const sesi=p=>{const k=n=>KADIN.includes(n),ad=G.names[p-1];return (k(ad)?'k':'e')+G.names.slice(0,p-1).filter(n=>k(n)===k(ad)).length;};
const yukle=v=>KON[v]??=fetch('sesler/'+v+KSUR).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>AC.decodeAudioData(b)).catch(()=>{delete KON[v];}); // inmezse yazı yeter
async function oku(p,t){if(muted||!sesAc())return;const pl=Object.values(LAFP).flat().includes(t),v=(pl?'p-':'')+sesi(p),t0=Date.now(),b=await yukle(v);
  if(!b||muted||Date.now()-t0>1500)return;const [bas,sure]=YER[v][Object.values(pl?LAFP:LAF).flat().indexOf(t)];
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
function say(p,k,olasilik=.4){if(!p||OPT.laf==='kapali'||Math.random()>olasilik||Date.now()-(G.sayAt||0)<Math.max(3500,4000*SPD[OPT.spd]))return; // laf yarıda kesilmesin
  G.sayAt=Date.now();const el=document.createElement('div');el.className='laf';el.setAttribute('aria-hidden','true');const l=LAF[k]||LAFP[k];el.textContent=l[Math.random()*l.length|0];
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
$('nasil').onclick=e=>{if(e.target===$('nasil'))$('nasil').close();};
function syncOpts(){document.querySelectorAll('.seg').forEach(s=>s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',OPT[s.dataset.k]===b.dataset.v)));
  const css=(k,v)=>document.documentElement.style.setProperty(k,v);css('--spd',SPD[OPT.spd]);
  FELT[OPT.felt].forEach((c,i)=>css('--felt'+['0','','2','3'][i],c));css('--back',BACKCSS.replaceAll('8f1d2c',BACK[OPT.back]));
  document.querySelector('meta[name=theme-color]').content=FELT[OPT.felt][3];
  try{localStorage.setItem('batak-opt',JSON.stringify(OPT));}catch{}}
document.querySelectorAll('.seg button').forEach(b=>{b.type='button';b.onclick=()=>{OPT[b.parentElement.dataset.k]=b.dataset.v;syncOpts();render();};});
syncOpts();

const bekle=ms=>new Promise(r=>setTimeout(r,ms));
// adım adım yükleme: önce ekran, sonra kart sesleri, resimli kartlar, en son internetsiz kopya; hepsi tek tek iner
(async()=>{if(document.readyState!=='complete')await new Promise(r=>addEventListener('load',r,{once:true}));
  await bekle(300);await new Promise(r=>{const e=document.createElement('script');e.src='sesler/kart.js';e.onload=e.onerror=r;document.head.append(e);});
  for(const s of [0,1,2,3])for(const r of [11,12,13]){const m=new Image();m.src=`kartlar/${s}${r}.svg`;await m.decode().catch(()=>{});await bekle(60);}
  if(!('serviceWorker' in navigator)||location.protocol==='file:')return;
  await bekle(1500);await navigator.serviceWorker.register('sw.js').catch(()=>{});await navigator.serviceWorker.ready;
  const pisti=/pisti/.test(location.pathname); // Pişti sesleri Batak sayfasında inmez
  for(const v of Object.keys(YER).filter(v=>pisti||v[1]!=='-').sort((a,b)=>(b[1]==='-')-(a[1]==='-'))){await bekle(2000);if(!await caches.match('sesler/'+v+KSUR))await fetch('sesler/'+v+KSUR).then(r=>r.blob()).catch(()=>{});}
})();

// ana ekrandan açılan uygulama günlerce bellekte kalabiliyor: ana sayfadayken geri dönülünce yeni sürüm alınır
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&performance.now()>6e5&&navigator.onLine&&!$('intro').hidden&&!document.querySelector('dialog[open]'))location.reload();});
