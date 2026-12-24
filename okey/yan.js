// Okey ve 101 telefonda hep yan açılır. iPhone sitelerin ekranı çevirmesine izin vermediği için oyun, sayfanın içinde yan duran bir çerçevede çalışır; telefon gerçekten çevrilince çerçeve düzelir, oyun kaldığı yerden sürer.
(()=>{const d=document;
  if(self!==top){d.head.append(Object.assign(d.createElement('base'),{target:'_top'})); // bağlantılar bütün sayfayı değiştirsin
    const kok=d.documentElement,ayar=()=>{const p=parent;
      // bazı Android telefonlarda sayfanın son 50 pikseli ekranın dışında kalıyor: yer artıyorsa o uç boş bırakılır
      const dik=p.innerHeight>p.innerWidth;kok.style.setProperty('--sag',(dik?Math.max(0,Math.min(56,innerWidth-innerHeight*2.056)):0)+'px');
      const c=getComputedStyle(kok).getPropertyValue('--felt3');if(c)p.document.body.style.background=c;};
    addEventListener('resize',ayar);addEventListener('load',ayar);addEventListener('click',()=>setTimeout(ayar));ayar();return;}
  if(!matchMedia('(pointer:coarse)').matches)return;
  d.write('<body style="margin:0;overflow:hidden;background:#0b2a1c"><i id="pay" style="position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)"></i><iframe id="yan" title="Oyun" allow="web-share; autoplay" style="position:fixed;left:0;top:0;border:0;transform-origin:0 0"></iframe><plaintext style="display:none">');
  const f=d.getElementById('yan'),boy=()=>{const s=getComputedStyle(d.getElementById('pay')),[T,R,B,L]=['Top','Right','Bottom','Left'].map(k=>parseFloat(s['padding'+k])||0),w=innerWidth-L-R,h=innerHeight-T-B,dik=innerHeight>innerWidth;
    f.style.width=(dik?h:w)+'px';f.style.height=(dik?w:h)+'px';f.style.transform=dik?`translate(${L+w}px,${T}px) rotate(90deg)`:`translate(${L}px,${T}px)`;scrollTo(0,0);};
  boy();addEventListener('resize',boy);addEventListener('orientationchange',()=>setTimeout(boy,300));f.src=location.pathname+'?yan';
})();
