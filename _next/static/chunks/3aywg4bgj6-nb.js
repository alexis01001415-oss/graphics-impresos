(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,90222,a=>{"use strict";let b=`.obra {
  display: grid;
  color: #102bbf;
  background: #fff7e6;
}
img {
  width: 100%;
  object-fit: cover;
}`,c=`function mostrar(foto) {
  foto.animate(
    [{ scale: '1.12' },
     { scale: '1' }],
    { duration: 650,
      easing: 'ease-out' }
  )
}`,d=a=>Math.min(1,Math.max(0,a));a.s(["startEditor",0,function(a,e,f,g){let h,i=e.querySelector("code"),j=e.querySelector(".sx-status span:last-child"),k=a.querySelector(".sx-screen"),l=a.querySelector("#probar-web"),m=[{name:"html",text:g,from:-.125,to:.15},{name:"css",text:b,from:.21,to:.38},{name:"js",text:c,from:.48,to:.67}],n=-1,o=0,p=0,q=1,r=0/0;function s(){o=0;let b=Math.max(-.125,Math.min(.85,(p-a.getBoundingClientRect().top)/q));if(b===r)return;r=b;let c=b<m[1].from?0:b<m[2].from?1:2,l=m[c];if(c!==n){var s;let a,b,d,k,m;0===c&&(l.text=f.querySelector("input[value=luz]:checked")?g.replace("patio.webp","luz.webp").replace("Patio de arcos","Columnas de luz"):g),n=c,e.dataset.file=l.name,s=l.text,a=document.createDocumentFragment(),b=[],d=0,k=s.split("\n").map(c=>{let e=document.createElement("span");e.className="sx-line";let f=d;for(let a of c.split(/("[^"]*"|'[^']*'|#[0-9a-f]+|\.obra|\b(?:img|figure|figcaption|function|animate|mostrar|650)\b|[\w-]+(?=[:=]))/g)){if(!a)continue;let c=document.createTextNode("");if(/^["'#]|^650$/.test(a)){let a=document.createElement("b");a.append(c),e.append(a)}else if(/^[a-z.-]+$/.test(a)){let a=document.createElement("i");a.append(c),e.append(a)}else e.append(c);b.push({node:c,text:a,offset:d}),d+=a.length}return a.append(e),{line:e,start:f,end:d++}}),i.replaceChildren(a),m=-1,h=a=>{if(m!==a){for(let{node:c,text:d,offset:e}of b)e>=Math.max(m,a)||e+d.length<=Math.min(m,a)||(c.data=d.slice(0,Math.max(0,a-e)));for(let[b,{line:c,start:d,end:e}]of k.entries()){let f=d<=a&&a<=e;c.toggleAttribute("data-caret",f),f&&(j.textContent="Ln "+(b+1)+"  Col "+(a-d+1))}m=a}}}h(Math.round(l.text.length*d((b-l.from)/(l.to-l.from))));let t=(a,c,e)=>{let f=d((b-c)/(e-c));k.style.setProperty("--sx-"+a,String(f*f*(3-2*f)))};t("split",.01,.14),t("reveal",.064,.15),t("paint",.25,.38),t("zoom",.57,.71),t("live",.695,.85);let u=b<.8;f.inert!==u&&(f.inert=u)}function t(){o||(o=requestAnimationFrame(s))}function u(){p=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,q=Math.max(1,l.offsetTop-(parseFloat(getComputedStyle(l).scrollMarginTop)||0)),t()}let v=new ResizeObserver(u);return v.observe(a),v.observe(k),window.addEventListener("scroll",t,{passive:!0}),u(),()=>{for(let a of(v.disconnect(),window.removeEventListener("scroll",t),cancelAnimationFrame(o),["split","reveal","paint","zoom","live"]))k.style.removeProperty("--sx-"+a);f.inert=!1,i.textContent=g,j.textContent="",delete e.dataset.file}}])}]);