// Okey ve 101 telefonda hep yan açılır. iPhone sitelerin ekranı çevirmesine izin vermediği için oyun, sayfanın içinde yan duran bir çerçevede çalışır; telefon gerçekten çevrilince çerçeve düzelir, oyun kaldığı yerden sürer.
// Çerçeve bütün ekranı kaplar, çentik ve alt çizgi payını (YAN: sol, üst, sağ, alt) oyun içeriden bırakır: kenarda ayrı renk kalmaz.
(()=>{const d=document;
  if(self!==top){d.head.append(Object.assign(d.createElement('base'),{target:'_top'})); // bağlantılar bütün sayfayı değiştirsin
    // Parmak yalnız o yöne gerçekten kayabilen bir kutuyu (ayarlar, kurallar, yerdeki perler) kaydırır. Boşta kalan kaydırmayı iPhone bütün sayfayı çekmek için kullanıyor
    d.head.append(Object.assign(d.createElement('style'),{textContent:'*{overscroll-behavior:contain}'}));let kx=0,ky=0;
    d.addEventListener('touchstart',e=>{kx=e.touches[0].clientX;ky=e.touches[0].clientY;},{passive:true});
    d.addEventListener('touchmove',e=>{const x=e.touches[0].clientX-kx,y=e.touches[0].clientY-ky;let k=Math.abs(x)>Math.abs(y)?null:e.target;
      while(k&&!(/auto|scroll/.test(getComputedStyle(k).overflowY)&&(y>0?k.scrollTop>0:k.scrollTop+k.clientHeight<k.scrollHeight-1)))k=k.parentElement;
      if(!k&&e.cancelable)e.preventDefault();},{passive:false});
    const kok=d.documentElement;window.yanAyar=()=>{const p=parent,[l,t,r,b]=p.YAN||[0,0,0,0],dik=p.innerHeight>p.innerWidth;
      // bazı Android telefonlarda sayfanın son 50 pikseli ekranın dışında kalıyor: yer artıyorsa o uç boş bırakılır
      const pay=dik?Math.max(0,Math.min(56,innerWidth-l-r-(innerHeight-t-b)*2.056)):0;
      for(const [k,v] of [['--sol',l],['--st',t],['--sag',r+pay],['--sb',b]])kok.style.setProperty(k,v+'px');
      const c=getComputedStyle(kok).getPropertyValue('--felt3');if(c)p.document.body.style.background=c;};
    addEventListener('resize',yanAyar);addEventListener('load',yanAyar);addEventListener('click',()=>setTimeout(yanAyar));yanAyar();return;}
  if(!matchMedia('(pointer:coarse)').matches)return;
  for(const o of ['gesturestart','touchmove'])d.addEventListener(o,e=>e.preventDefault(),{passive:false});
  // Açılış perdesi: oyun arkada yüklenirken telefonun ne yana çevrileceğini gösterir, sonra yavaşça kalkar
  const tas=r=>`<b style="width:32px;height:44px;border-radius:3px;background:url(okey/taslar.webp?3) ${r/12*100}% 0/1300% 500%"></b>`;
  d.write(`<style>html{overflow:hidden;overscroll-behavior:none}#perde{position:fixed;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;background:inherit;color:#f3f1e8;font:600 19px system-ui,sans-serif;transition:opacity .4s}
#perde i{box-sizing:border-box;width:92px;height:172px;border:5px solid #f3f1e8;border-radius:17px;display:grid;place-items:center;rotate:-90deg;animation:cevir .75s .4s cubic-bezier(.5,0,.2,1) backwards}#perde u{display:flex;gap:3px;rotate:90deg}@keyframes cevir{from{rotate:0deg}}@media (prefers-reduced-motion:reduce){#perde i{animation:none}}</style>`);
  d.write('<body style="margin:0;overflow:hidden;background:#0b2a1c"><i id="pay" style="position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)"></i><iframe id="yan" title="Oyun" allow="web-share; autoplay" style="position:fixed;left:0;top:0;border:0;transform-origin:0 0"></iframe><div id="perde"><i><u>'+tas(10)+tas(11)+tas(12)+'</u></i>Telefonunu yan çevir</div><plaintext style="display:none">');
  const f=d.getElementById('yan'),boy=()=>{const s=getComputedStyle(d.getElementById('pay')),[T,R,B,L]=['Top','Right','Bottom','Left'].map(k=>parseFloat(s['padding'+k])||0),w=innerWidth,h=innerHeight,dik=h>w;
    window.YAN=dik?[T,R,B,L]:[L,T,R,B];f.style.width=(dik?h:w)+'px';f.style.height=(dik?w:h)+'px';f.style.transform=dik?`translate(${w}px,0) rotate(90deg)`:'none';scrollTo(0,0);f.contentWindow?.yanAyar?.();};
  boy();addEventListener('resize',boy);addEventListener('orientationchange',()=>setTimeout(boy,300));const p=d.getElementById('perde'),kalk=()=>{p.style.opacity=0;p.style.pointerEvents='none';setTimeout(()=>p.remove(),450);};
  if(innerWidth>innerHeight)p.textContent=''; // telefon zaten yan
  p.onclick=kalk;setTimeout(kalk,6000);f.onload=()=>setTimeout(kalk,p.textContent?Math.max(0,1700-performance.now()):0);f.src=location.pathname+'?yan';
})();
