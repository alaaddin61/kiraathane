// Okey ve 101 telefonda hep yan açılır. iPhone sitelerin ekranı çevirmesine izin vermediği için oyun, sayfanın içinde yan duran bir çerçevede çalışır; telefon gerçekten çevrilince çerçeve düzelir, oyun kaldığı yerden sürer.
// Çerçeve bütün ekranı kaplar, çentik ve alt çizgi payını (YAN: sol, üst, sağ, alt) oyun içeriden bırakır: kenarda ayrı renk kalmaz.
(()=>{const d=document;
  if(self!==top){d.head.append(Object.assign(d.createElement('base'),{target:'_top'})); // bağlantılar bütün sayfayı değiştirsin
    const kok=d.documentElement;window.yanAyar=()=>{const p=parent,[l,t,r,b]=p.YAN||[0,0,0,0],dik=p.innerHeight>p.innerWidth;
      // bazı Android telefonlarda sayfanın son 50 pikseli ekranın dışında kalıyor: yer artıyorsa o uç boş bırakılır
      const pay=dik?Math.max(0,Math.min(56,innerWidth-l-r-(innerHeight-t-b)*2.056)):0;
      for(const [k,v] of [['--sol',l],['--st',t],['--sag',r+pay],['--sb',b]])kok.style.setProperty(k,v+'px');
      const c=getComputedStyle(kok).getPropertyValue('--felt3');if(c)p.document.body.style.background=c;};
    addEventListener('resize',yanAyar);addEventListener('load',yanAyar);addEventListener('click',()=>setTimeout(yanAyar));yanAyar();return;}
  if(!matchMedia('(pointer:coarse)').matches)return;
  for(const o of ['gesturestart','touchmove'])d.addEventListener(o,e=>{if(o[0]==='g'||e.touches.length>1)e.preventDefault();},{passive:false});
  d.write('<body style="margin:0;overflow:hidden;background:#0b2a1c"><i id="pay" style="position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)"></i><iframe id="yan" title="Oyun" allow="web-share; autoplay" style="position:fixed;left:0;top:0;border:0;transform-origin:0 0"></iframe><plaintext style="display:none">');
  const f=d.getElementById('yan'),boy=()=>{const s=getComputedStyle(d.getElementById('pay')),[T,R,B,L]=['Top','Right','Bottom','Left'].map(k=>parseFloat(s['padding'+k])||0),w=innerWidth,h=innerHeight,dik=h>w;
    window.YAN=dik?[T,R,B,L]:[L,T,R,B];f.style.width=(dik?h:w)+'px';f.style.height=(dik?w:h)+'px';f.style.transform=dik?`translate(${w}px,0) rotate(90deg)`:'none';scrollTo(0,0);f.contentWindow?.yanAyar?.();};
  boy();addEventListener('resize',boy);addEventListener('orientationchange',()=>setTimeout(boy,300));f.src=location.pathname+'?yan';
})();
