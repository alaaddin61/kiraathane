// Okey ve 101'in ortak kısmı: taşlar, ıstaka, sürükleme, taş sesleri. Değişince okey.html, yuzbir.html ve sw.js içindeki "tas.js?5" sayısı artırılır.
// Sayfa şunları verir: G (oyun), isaretle(t,e): ıstakadaki taşa işaret koyar, birak(t,v): sürüklenen taşın masada gideceği yer, hizliAt(): seçili taşı atar, alirim(): yerden alır
// taş {s,r,d}: s renk (0 sarı, 1 mavi, 2 siyah, 3 kırmızı, 4 sahte okey), r 1-13, d takım (0-1). Göstergenin bir büyüğü okeydir, her taşın yerine geçer; sahte okey okeyin sayısı sayılır
const tasNo=t=>t.d*100+(t.s===4?90:t.s*20+t.r),sonraki=p=>(p+1)%4;
const okeyMi=t=>t.s===G.okey.s&&t.r===G.okey.r,kim=t=>t.s===4?G.okey:t,tip=t=>{const k=kim(t);return k.s*13+k.r-1;};
const okeySay=h=>h.reduce((t,x)=>t+okeyMi(x),0);
function taslar(rnd=Math.random){const d=[];for(const k of [0,1]){for(let s=0;s<4;s++)for(let r=1;r<=13;r++)d.push({s,r,d:k});d.push({s:4,r:0,d:k});}
  for(let i=d.length-1;i>0;i--){const j=rnd()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]];}return d;}
function ciftler(h){const c={};for(const t of h)if(!okeyMi(t))(c[tip(t)]??=[]).push(t);const p=[],tek=[];for(const a of Object.values(c)){while(a.length>1)p.push(a.splice(0,2));tek.push(...a);}return {p,tek,j:h.filter(okeyMi)};}

// ---- ıstaka: SIRA kat, her katta KOL yer; G.raf hangi yerde hangi taş olduğunu tutar. UC: dizinin son sayısı (14 ise 12-13-1 olur) ----
let KOL=12,SIRA=2,UC=14;
// yan yana duran taşlar per mi (soldan sağa ya da sağdan sola sıralı, ya da aynı sayının farklı renkleri). Perse {k,dizi,s,bas,v} döner, v taşların toplamı
function perCoz(k){if(k.length<3)return null;const y=k.map(t=>okeyMi(t)?null:kim(t)),v=y.filter(x=>x);if(!v.length)return null;let en=null;const aday=m=>{if(!en||m.v>en.v)en=m;};
  if(k.length<5&&v.every(x=>x.r===v[0].r)&&new Set(v.map(x=>x.s)).size===v.length)aday({k,r:v[0].r,v:v[0].r*k.length});
  if(k.length<=13&&v.every(x=>x.s===v[0].s))for(const [q,z] of [[k,y],[k.slice().reverse(),y.slice().reverse()]]){const i=z.findIndex(x=>x);
    for(const b of z[i].r===1&&UC>13?[1-i,14-i]:[z[i].r-i])if(b>=1&&b+z.length-1<=UC&&z.every((x,j)=>!x||x.r===b+j||x.r===1&&b+j===14))aday({k:q,dizi:true,s:v[0].s,bas:b,v:z.reduce((t,_,j)=>t+(b+j===14?1:b+j),0)});}
  return en;}
// ıstakada yan yana duran perler: en çok taşı, eşitse en yüksek toplamı veren bölme
function perler(raf){const out=[];for(let s=0;s<SIRA;s++){let k=[];for(let i=0;i<=KOL;i++){const t=i<KOL?raf[s*KOL+i]:null;if(t){k.push(t);continue;}
    const en=[[0,null]];for(let b=1;b<=k.length;b++){en[b]=en[b-1];for(let a=0;a<=b-3;a++){const m=perCoz(k.slice(a,b));if(m){const v=en[a][0]+(b-a)*1000+m.v;if(v>en[b][0])en[b]=[v,{m,o:en[a][1]}];}}}
    for(let x=en[k.length][1];x;x=x.o)out.push(x.m);k=[];}}
  return out;}
function yerlestir(b,kalan){const T=SIRA*KOL;for(const ara of [()=>1,k=>k.length>2,()=>0]){const r=Array(T).fill(null);let p=0,ok=true;
    for(const k of b){if(p%KOL&&p%KOL+k.length>KOL)p+=KOL-p%KOL;if(k.length>KOL||p+k.length>T){ok=false;break;}k.forEach(t=>r[p++]=t);if(p%KOL&&ara(k))p++;}
    if(!ok)continue;const bos=[...r.keys()].filter(i=>!r[i]),son=bos.filter(i=>i>=p),uc=bos.filter(i=>i<p&&(i%KOL===KOL-1||!r[i+1])),yer=[...son,...uc.reverse()];if(yer.length<kalan.length&&ara([0,0,0]))continue;
    kalan.forEach((t,i)=>r[[...yer,...bos.filter(i=>!yer.includes(i))][i]]=t);return r;}
  const d=[...b.flat(),...kalan];return Array.from({length:T},(_,i)=>d[i]||null);}
const sayiSira=(a,b)=>kim(a).s-kim(b).s||kim(a).r-kim(b).r;
function ciftDiz(h){const {p,tek,j}=ciftler(h);return yerlestir(p,[...j,...tek.sort((a,b)=>kim(a).r-kim(b).r||kim(a).s-kim(b).s)]);}
function koyYer(t,i){const a=G.raf,f=a.indexOf(t);if(f<0||f===i)return;if(!a[i]){a[f]=null;a[i]=t;return;}
  const s=i/KOL|0,ic=j=>(j/KOL|0)===s;a[f]=null;let j=-1;/* aradaki yerler doluysa taşın kendi yeri, değilse en yakın boş yer kapanır */if(ic(f)&&a.slice(Math.min(f,i)+1,Math.max(f,i)).every(x=>x))j=f;else for(let u=1;u<KOL&&j<0;u++)for(const k of [i+u,i-u])if(k>=0&&k<SIRA*KOL&&ic(k)&&!a[k]){j=k;break;}
  if(j<0){a[f]=a[i];a[i]=t;return;}for(let k=j;k!==i;k+=Math.sign(i-j))a[k]=a[k+Math.sign(i-j)];a[i]=t;}
// birlikte taşınan taşlar: yardımlıda hazır per, değilse yan yana duran taşlar (ıstakadaki sırasıyla)
function blok(t){const a=G.raf,i=a.indexOf(t),P=yardim()?perler(a):[],m=P.find(m=>m.k.includes(t));if(m)return a.filter(x=>m.k.includes(x));const v=new Set(P.flatMap(m=>m.k)),s=(i/KOL|0)*KOL,ol=j=>a[j]&&!v.has(a[j]);let b=i,c=i;while(b>s&&ol(b-1))b--;while(c<s+KOL-1&&ol(c+1))c++;return a.slice(b,c+1);}
// taşları i. yerden başlayarak yan yana koyar; oradakiler sırası bozulmadan yana kayar, o kata sığmayan boş yere gider
function koyBlok(b,i){const n=b.length,f=G.raf.indexOf(b[0]),a=G.raf.map(t=>b.includes(t)?null:t),s=(i/KOL|0)*KOL,u=s+KOL,bas=Math.min(i,u-n),sol=[],ara=[],sag=[];
  for(let k=s;k<u;k++)if(a[k]){(k<bas?sol:k<bas+n?ara:sag).push([k,a[k]]);a[k]=null;}
  const saga=()=>{while(ara.length&&sag.length<u-bas-n)sag.unshift(ara.pop());},sola=()=>{while(ara.length&&sol.length<bas-s)sol.push(ara.shift());};if(f>=s&&f<bas){sola();saga();}else{saga();sola();}
  let c=bas+n;for(const x of sag){x[0]=Math.max(x[0],c);c=x[0]+1;}c=u-1;for(const x of [...sag].reverse()){x[0]=Math.min(x[0],c);c=x[0]-1;}
  c=bas-1;for(const x of [...sol].reverse()){x[0]=Math.min(x[0],c);c=x[0]-1;}c=s;for(const x of sol){x[0]=Math.max(x[0],c);c=x[0]+1;}
  for(const [k,t] of [...sol,...sag])a[k]=t;b.forEach((t,j)=>a[bas+j]=t);for(const [,t] of ara)a[a.lastIndexOf(null)]=t;G.raf=a;}
// eldeki taşlarla ıstakayı eşitler: giden taş kalkar, gelen taş sondaki boş yere konur. Yardımsızda oyun per aramaz, taşlar geldiği gibi durur
function rafla(){const h=G.hands[0],T=SIRA*KOL;if(!G.raf||G.raf.length!==T)G.raf=h.length&&yardim()?seriDiz(h):Array.from({length:T},(_,i)=>h[i]||null);G.raf=G.raf.map((t,i,a)=>t&&h.includes(t)&&a.indexOf(t)===i?t:null);
  for(const t of h)if(!G.raf.includes(t))G.raf[G.raf.lastIndexOf(null)]=t;}

// ---- çizim ----
let kb=false;addEventListener('keydown',()=>kb=true,true);addEventListener('pointerdown',()=>kb=false,true);
const odak=q=>{if(kb)document.querySelector(q)?.focus();};
const names=()=>['Sen',...(G.names||['Sağ','Karşı','Sol'])],duzey=()=>G.gun?'zor':OPT.diff,yardim=()=>OPT.yardim!=='yok';
// oyuncunun yüzü: adına göre hep aynı
const YUZLER={k:['👩🏻','👩🏼‍🦰','👩🏽‍🦱','👱🏻‍♀️','👩🏻‍🦱','👵🏻','👩🏼','👧🏻'],e:['👨🏻','🧔🏻','👨🏽‍🦱','👴🏻','👨🏼‍🦰','🧔🏽','👱🏻‍♂️','👨🏻‍🦳','👦🏻','👨🏼']},yuzu=n=>{const k=KADIN.includes(n),l=k?KADIN:NAMES.filter(x=>!KADIN.includes(x));return YUZLER[k?'k':'e'][l.indexOf(n)]||'🙂';};
function oturak(p,ad){const s=$('s'+p),nm=s.querySelector('.name');nm.textContent=ad;nm.className='name'+(G.turn===p?' turn':'');s.querySelector('.yuz').textContent=p?yuzu(names()[p]):'🙂';return s.querySelector('.info');}
const RENK=['Sarı','Mavi','Siyah','Kırmızı'],tasAd=t=>t.s===4?'Sahte okey':RENK[t.s]+' '+t.r;
function tasEl(t,tur='div'){const e=Object.assign(document.createElement(tur),{className:'tas'}),[x,y]=!t?[1,4]:t.s===4?[0,4]:[t.r-1,t.s];e.style.backgroundPosition=`${x/12*100}% ${y/4*100}%`;if(t?.d!=null)e.dataset.no=tasNo(t);return e;}
const el2=no=>document.querySelector(`#table [data-no="${no}"]`);
let UCUS=new Map();const kalk=(t,p)=>{const e=!p&&el2(tasNo(t));UCUS.set(tasNo(t),(e||$('s'+p).querySelector('.tahta')||$('s'+p)).getBoundingClientRect());};
function ucusCiz(){for(const [no,r] of UCUS){const e=el2(no);if(!e)continue;const t=e.getBoundingClientRect();e.style.setProperty('--fx',r.left+r.width/2-t.left-t.width/2+'px');e.style.setProperty('--fy',r.top+r.height/2-t.top-t.height/2+'px');e.style.setProperty('--rot','0deg');e.classList.add('ucus');}UCUS.clear();}
const dugme=(el,f,ad)=>{el.tabIndex=0;el.setAttribute('role','button');if(ad)el.setAttribute('aria-label',ad);el.onclick=f;};
function desteCiz(cekilir){const d=$('deste'),n=G.deste.length,kat=Math.ceil(n/9);d.className=cekilir&&yardim()?'al':'';d.disabled=!cekilir&&!TUT;d.innerHTML='';if(n){const e=tasEl(null);e.style.boxShadow=[...Array(kat)].flatMap((_,i)=>[`0 ${i*4+3}px 0 #eee7d6`,`0 ${i*4+4}px 0 #8f8871`]).concat(`0 ${kat*4+5}px 9px #000a`).join();e.style.marginTop=-kat*4+'px';d.append(e);d.insertAdjacentHTML('beforeend',`<b style="margin-top:${-kat*2}px">${n}</b>`);}d.onclick=cekerim;
  for(const [id,t] of [['gos',G.gos],['okeyT',yardim()&&G.okey]]){const e=$(id);e.innerHTML='';e.hidden=!t;if(G.asama&&t){e.append(tasEl({s:t.s,r:t.r}));e.append(Object.assign(document.createElement('small'),{textContent:id==='gos'?'Gösterge':'Okey'}));e.setAttribute('aria-label',(id==='gos'?'Gösterge: ':'Okey: ')+tasAd(t));}}}
// atılan taşlar masada hafif dağınık durur, taşın eğimi hep aynıdır
function yigin(a,l,n=3){a.innerHTML='';l.slice(-n).forEach((t,i,x)=>{const e=tasEl(t),k=tasNo(t),son=i===x.length-1;e.style.rotate=(k*37%11-5)*(son?.7:1.8)+'deg';if(!son)e.style.translate=`${k*13%9-4}px ${k*7%7-3}px`;a.append(e);});}
function atilanlar(){if(!G.asama)return;const N=names(),b=$('atilanB');b.innerHTML='';G.atik.forEach((a,p)=>{const d=document.createElement('div');d.append(Object.assign(document.createElement('h3'),{textContent:N[p]}));if(!a.length)d.append('Henüz taş atmadı.');for(const t of a){const e=tasEl(t);e.setAttribute('role','img');e.setAttribute('aria-label',tasAd(t));d.append(e);}b.append(d);});$('atilan').showModal();}
let TUT=null,BEKLE=false,TIK={};const ESKI=new Map(),SAKIN=matchMedia('(prefers-reduced-motion:reduce)'),orta=r=>[r.left+r.width/2,r.top+r.height/2];
function istaka(){if(BEKLE=!!TUT)return;rafla();for(const e of document.querySelectorAll('#istaka .tas'))if(!ESKI.has(+e.dataset.no))ESKI.set(+e.dataset.no,e.getBoundingClientRect());for(const i of ['seriB','ciftB']){$(i).disabled=!G.asama;$(i).hidden=!yardim();}const el=$('istaka'),iyi=new Set(G.asama&&yardim()?perler(G.raf).flatMap(m=>m.k):[]);el.innerHTML='';el.style.setProperty('--kol',KOL);el.style.setProperty('--sira',SIRA);
  G.raf.forEach((t,i)=>{const y=Object.assign(document.createElement('div'),{className:'yuva'});y.dataset.i=i;if(!t){if(G.sec)y.onclick=()=>{koyYer(G.sec,i);G.sec=null;kaydet();render();};el.append(y);return;}
    const e=tasEl(t),on=G.sec===t;if(iyi.has(t))e.classList.add('hazir');if(okeyMi(t)&&yardim())e.classList.add('okey');if(G.yeniT===t)e.classList.add('yeni');if(on)e.classList.add('secili');if(G.anim){e.classList.add('deal');e.style.setProperty('--i',i);}isaretle(t,e);
    dugme(e,()=>{const z=performance.now(),iki=!kb&&TIK.t===t&&z-TIK.z<350;TIK={t:iki?null:t,z};if(iki&&G.turn===0&&G.bit&&G.asama==='oyna'){G.sec=t;return void hizliAt();}G.sec=on?null:t;render();},tasAd(t)+(okeyMi(t)&&yardim()?', okey':''));e.setAttribute('aria-pressed',on);
    e.onkeydown=k=>{const g={ArrowLeft:-1,ArrowRight:1,ArrowUp:-KOL,ArrowDown:KOL}[k.key];if(k.key==='Enter'||k.key===' '){if(!k.repeat){k.preventDefault();e.click();el2(tasNo(t))?.focus();}}
      else if(g&&i+g>=0&&i+g<SIRA*KOL){k.preventDefault();koyYer(t,i+g);kaydet();render();el2(tasNo(t))?.focus();}};
    e.onpointerdown=v=>surukle(v,e,t);y.append(e);el.append(y);});
  // yeri değişen taş eski yerinden kayar
  if(!G.anim&&!SAKIN.matches)for(const e of el.querySelectorAll('.tas')){const no=+e.dataset.no,r=ESKI.get(no);if(!r||UCUS.has(no))continue;const [a,b]=orta(r),[x,y]=orta(e.getBoundingClientRect());if(Math.hypot(a-x,b-y)>1)e.animate([{transform:`translate(${a-x}px,${b-y}px)`,zIndex:2},{transform:'none',zIndex:2}],{duration:220,easing:'cubic-bezier(.2,.8,.3,1)'});}ESKI.clear();}
// taşı parmakla ya da fareyle taşımak. al: 'deste' (taş tutunca çekilir, bırakılan yere konur) ya da 'yer' (soldakinin attığı taş, ıstakaya bırakılınca alınır), yoksa taş ıstakadan tutulmuştur.
// Taşı basılı tutunca yanındakilerle birlikte (blok) kalkar. Taşırken öteki taşlar açılıp yer gösterir. Istakanın üstünde bırakınca sayfanın birak(t,v) işlevi {e: parlayacak yer, f: yapılacak iş} döner
const icinde=(e,v)=>{const r=e.getBoundingClientRect();return v.clientX>=r.left&&v.clientX<=r.right&&v.clientY>=r.top&&v.clientY<=r.bottom;},cekebilir=()=>G.turn===0&&G.bit&&G.asama==='cek';
function surukle(v,kay,t,al){if(v.button||TUT||al&&(!cekebilir()||al==='yer'&&$('a3').onclick!==alirim))return;const x0=v.clientX,y0=v.clientY,id=v.pointerId,A=$('a0');let e,Y,L,B=null,ilk=0,yer=-1,hdf=null,parla=null;
  const basla=()=>{L=$('istaka').getBoundingClientRect();Y=[...document.querySelectorAll('.yuva')].map(y=>{const r=y.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];});
    if(!al){e=kay;(B?B.map(x=>el2(tasNo(x))):[e]).forEach(x=>x.classList.add('tut',...(B?['blok']:[])));return;}
    const r=(kay.querySelector('.tas:last-of-type')||kay).getBoundingClientRect(),w=document.querySelector('.yuva').clientWidth;if(al==='deste'){t=cekis();TUT=t;render();}else{t=G.atik[3].at(-1);TUT=t;kay.lastChild.style.visibility='hidden';}
    e=tasEl(t);delete e.dataset.no;e.classList.add('tasinan');Object.assign(e.style,{width:w+'px',left:r.left+r.width/2-w/2+'px',top:r.top+r.height/2-w*.697+'px'});document.body.append(e);};
  const sure=al?0:setTimeout(()=>{const b=blok(t);if(e||b.length<2)return;B=b;ilk=b.indexOf(t);basla();sfx2('tik');},380);if(!al)TUT=t;
  const koyAl=i=>B?koyBlok(B,Math.max((i/KOL|0)*KOL,i-ilk)):koyYer(t,i);
  const goster=i=>{if(i===yer)return;yer=i;const a=G.raf;let b=a;if(i>=0){G.raf=a.slice();if(!a.includes(t))G.raf[a.lastIndexOf(null)]=t;koyAl(i);b=G.raf;G.raf=a;}
    a.forEach((x,j)=>{if(!x||x===t||B?.includes(x))return;const k=b.indexOf(x);document.querySelector(`#istaka [data-no="${tasNo(x)}"]`)?.style.setProperty('translate',k===j?'':`${Y[k][0]-Y[j][0]}px ${Y[k][1]-Y[j][1]}px`);});};
  const isik=x=>{if(x===parla)return;parla?.classList.remove('hedef');parla=x;x?.classList.add('hedef');};
  const oy=v=>{if(v.pointerId!==id)return;const dx=v.clientX-x0,dy=v.clientY-y0;if(!e){if(Math.hypot(dx,dy)<7)return;clearTimeout(sure);basla();}for(const x of B?B.map(x=>el2(tasNo(x))):[e])x.style.translate=`${dx}px ${dy}px`;
    const h=L.height/SIRA,at=al!=='yer'&&icinde(A,v);hdf=!B&&(at||!al&&v.clientY<L.top-h*.55)?birak(t,v):null;let i=-1;if(!at&&v.clientY>L.top-h*.25){let en=1/0;Y.forEach(([x,y],j)=>{const u=Math.hypot(x-v.clientX,y-v.clientY);if(u<en){en=u;i=j;}});}
    goster(i);isik(hdf?.e||null);};
  const son=v=>{if(v.pointerId!==id)return;for(const o of ['pointermove','pointerup','pointercancel'])removeEventListener(o,o==='pointermove'?oy:son);clearTimeout(sure);if(!e){if(!al){TUT=null;setTimeout(()=>{if(BEKLE&&!TUT)render();},60);}return;}
    const sus=c=>{if(c.isTrusted){c.stopPropagation();c.preventDefault();}};addEventListener('click',sus,true);setTimeout(()=>removeEventListener('click',sus,true),60);isik(null);
    const r=e.getBoundingClientRect(),i=v.type==='pointerup'?yer:-1;if(v.type!=='pointerup')hdf=null;
    if(al==='yer'){if(i<0){Object.assign(e.style,{transition:'translate .18s,scale .18s',translate:'0 0',scale:1});return void setTimeout(()=>{e.remove();TUT=null;render();},180);}alirim();}
    if(B)for(const x of B)ESKI.set(tasNo(x),el2(tasNo(x)).getBoundingClientRect());if(al)e.remove();TUT=null;rafla();G.sec=null;if(hdf?.f(r))return;
    if(i>=0){koyAl(i);if(!al)sfx2('tik');}ESKI.set(tasNo(t),r);kaydet();render();};
  addEventListener('pointermove',oy);addEventListener('pointerup',son);addEventListener('pointercancel',son);}
$('istaka').oncontextmenu=e=>e.preventDefault(); // basılı tutunca telefonun menüsü açılmasın
$('deste').onpointerdown=v=>surukle(v,$('deste'),null,'deste');$('a3').onpointerdown=v=>surukle(v,$('a3'),null,'yer');
function cekis(){const t=cek(0);G.yeniT=t;sfx2('cek');kaydet();msg(yardim()&&okeyMi(t)?'Okey geldi!':tasAd(t)+' geldi');return t;}
function cekerim(){if(!cekebilir())return;const r=$('deste').getBoundingClientRect();UCUS.set(tasNo(cekis()),r);render();odak('#istaka .yeni');}
function dizerim(f){G.raf=f(G.hands[0]);G.sec=null;sfx2('tik');kaydet();render();}
// botun çektiği taş masadan onun tahtasına uçar
async function ucur(r,p,t){sfx2('cek');render();if(!r)return;const e=tasEl(t),k=$('s'+p),h=(k.querySelector('.tahta')||k).getBoundingClientRect();delete e.dataset.no;e.classList.add('giden');Object.assign(e.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});document.body.append(e);e.getBoundingClientRect();
  e.style.translate=`${h.left+h.width/2-r.left-r.width/2}px ${h.top+h.height/2-r.top-r.height/2}px`;e.style.scale=.6;await sleep(300);e.remove();await sleep(80);}
// el bitince taşlar oyuncunun yerinden masaya açılır. satir: {p, ad, grup: [[taş]], son: ayrı duran son taş, not}. Dokununca geçilir
async function sahne(baslik,alt,satir){const v=SPD[OPT.spd],o=document.createElement('div'),ekle=(k,s,m='')=>k.appendChild(Object.assign(document.createElement('div'),{className:s,textContent:m})),l=[];o.id='sahne';o.setAttribute('role','status');ekle(o,'bas',baslik);if(alt)ekle(o,'alt',alt);
  const kutu=ekle(o,'sat'+(satir.length>1?' cok':''));for(const r of satir){if(satir.length>1)ekle(kutu,'ad',r.ad);const g=ekle(kutu,'gr');for(const [k,s] of [...r.grup.map(k=>[k]),...(r.son?[[[r.son],1]]:[])]){const d=ekle(g,s?'sonT':'');for(const t of k){const e=tasEl(t);delete e.dataset.no;if(okeyMi(t))e.classList.add('okey');d.append(e);l.push([e,r.p,d]);}if(s&&satir.length<2)ekle(d,'yazi','Son taş');}if(satir.length>1)ekle(kutu,'not',r.not);}
  document.body.append(o);const ara=satir.length>1?22:60;let z=0,son=null;if(!SAKIN.matches)l.forEach(([e,p,d],i)=>{if(son&&son!==d){z+=70;}if(son!==d&&(ara>30||i%3===0))setTimeout(()=>o.isConnected&&sfx2('tas'),z*v);son=d;const [a,b]=orta($('s'+p).getBoundingClientRect()),[x,y]=orta(e.getBoundingClientRect());e.animate([{transform:`translate(${a-x}px,${b-y}px) scale(.5)`,opacity:0},{opacity:1,offset:.3},{transform:'none'}],{duration:420*v,delay:z*v,fill:'backwards',easing:'cubic-bezier(.25,.8,.3,1)'});z+=ara;});
  let gec;await Promise.race([sleep(z+(satir.length>1?3600:2600)),new Promise(r=>{gec=r;setTimeout(()=>{o.onclick=r;addEventListener('keydown',gec);},250);})]);removeEventListener('keydown',gec);o.remove();}
// sesler: gerçek domino ve mahjong taşı kayıtları (freesound.org, CC0). koy: masaya konan, tik: ıstakaya değen, cek: yığından alınan taş, kar: karıştırma
const TS={koy:[[.15,.2],[.47,.2],[.79,.2],[1.11,.2],[1.43,.2],[1.75,.2],[2.07,.2]],tik:[[2.39,.13],[2.64,.13],[2.89,.13],[3.14,.13],[3.39,.13]],cek:[[3.64,.16],[3.92,.16],[4.2,.16]],kar:[[4.48,1.15],[5.75,1.15]]},TDOSYA=bekle(600).then(()=>fetch('sesler/tas.mp3?1')).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);let TB=null,TK=0,tson={};
async function sesHazir(){if(TB||!sesAc())return;const d=await TDOSYA;if(!d||TB)return;try{const b=await AC.decodeAudioData(d.slice(0)),x=b.getChannelData(0);let i=.05*b.sampleRate|0;while(i<x.length&&Math.abs(x[i])<.05)i++;TK=Math.max(-.06,Math.min(.06,i/b.sampleRate-.1521));TB=b;}catch{}} // tarayıcılar mp3'ün başını farklı keser, kayma ölçülür
function sfx2(k){if(muted||!sesAc())return;if(!TB)return void sesHazir();const v=SPD[OPT.spd],cal=(ad,g,vol)=>{const l=TS[ad];let i=Math.random()*(l.length-1)|0;if(i>=(tson[ad]??9))i++;tson[ad]=i;const s=AC.createBufferSource(),a=AC.createGain();s.buffer=TB;s.playbackRate.value=.97+Math.random()*.06;a.gain.value=vol*(.88+Math.random()*.12);s.connect(a).connect(AC.destination);s.start(AC.currentTime+g,Math.max(0,l[i][0]+TK),l[i][1]);};
  if(k==='dagit'){cal('kar',0,.8);for(let i=0;i<9;i++)cal('tik',(.35+i*.06)*v+Math.random()*.02,.5+Math.random()*.4);}else if(k==='per')for(let i=0;i<3;i++)cal('koy',(.25+i*.1)*v+Math.random()*.02,.7);else if(k==='tik')cal('tik',0,.9);else if(k==='cek'){cal('cek',0,.9);cal('tik',.26*v,.9);}else cal('koy',.3*v,.95);}

// ---- ortak küçük işler ----
function coz(t){const m=new Map(taslar().map(c=>['k'+tasNo(c),c]));return JSON.parse(t,(k,v)=>{if(typeof v!=='string'||!/^k\d+$/.test(v))return v;if(!m.has(v))throw 0;return m.get(v);});} // taşlar "k12" diye yazılır, açılırken aynı taş hep aynı nesne olur
const yazT=a=>JSON.stringify(Object.fromEntries(a.map(k=>[k,G[k]])),(k,v)=>v&&v.d!=null&&v.r!=null?'k'+tasNo(v):v);
const okut=k=>{try{return JSON.parse(localStorage.getItem(k))||{};}catch{return {};}},koy=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch{}};
function rozetCiz(R,a){const ks=Object.keys(R);$('rozetH').textContent=`Rozetlerim (${ks.filter(k=>a[k]).length}/${ks.length})`;$('rozetBox').innerHTML=ks.map(k=>`<li class="${a[k]?'var':''}">${a[k]?R[k][0]:'🔒'} <b>${R[k][1]}</b><small>${R[k][2]}</small></li>`).join('');}
function vitrin(l){$('fan').innerHTML='';l.forEach(([s,r],i)=>{const e=tasEl({s,r});e.style.animationDelay=i*60+'ms';$('fan').append(e);});}
document.querySelectorAll('.tasOrnek').forEach(e=>{const ad=[];e.setAttribute('role','img');for(const g of e.dataset.k.split(';')){const d=document.createElement('div');for(const x of g.split(' ')){const [s,r]=x.split('-').map(Number);d.append(tasEl({s,r}));ad.push(tasAd({s,r}));}e.append(d);}e.setAttribute('aria-label',ad.join(', '));});
for(const i of ['ayar','atilan'])$(i).onclick=e=>{if(e.target===$(i))$(i).close();};
for(const [i,l] of [['seriB',[[1,3],[2,3],[3,3]]],['ciftB',[[5,3],[5,3]]]])$(i).firstChild.append(...l.map(([r,s])=>tasEl({s,r})));$('seriB').onclick=()=>dizerim(seriDiz);$('ciftB').onclick=()=>dizerim(ciftDiz);
$('ayarBtn').onclick=()=>$('ayar').showModal();
if(OPT.yardim!=='yok')OPT.yardim='var';
