{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5577999701777?text="+encodeURIComponent(t),PADRAO="Olá! Vi o site da Senso Vital e quero saber como começar a treinar.";
const zap=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,PADRAO));$("[data-year]").textContent=new Date().getFullYear();
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Vitória da Conquista (o do Google)
const U=[5.5,22],H=[null,U,U,U,U,U,[7,12]],D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],f=x=>Math.floor(x)+"h"+(x%1?"30":"");
const hora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Bahia",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
const d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,o=H[d],on=!!o&&h>=o[0]&&h<o[1];let s;
if(on)s=`até as ${f(o[1])} de hoje`;else if(o&&h<o[0])s=`abre hoje às ${f(o[0])}`;else{let k=1;while(!H[(d+k)%7])k++;const q=(d+k)%7;s=`abre ${k==1?"amanhã":D[q]} às ${f(H[q][0])}`}
document.body.classList.toggle("on",on);const e=on?"Aberta agora":"Fechada agora";$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=`${e}, ${s}`;
$$(".galho li").forEach(l=>l.classList.toggle("hoje",+l.dataset.d==d))};
hora();setInterval(hora,6e4);
// a sua árvore: 6 escolhas de 2 folhas + o horário na folha do topo = as 13 folhas da logo
const fo=$$(".planta .fo"),op=$$("[data-m]"),pe=$$("[data-p]"),press=b=>b.getAttribute("aria-pressed")=="true",cl=[1,2,5,6,7,8,9,10];let viu=false;
cl.forEach(i=>fo[i].classList.add("cl"));
const lista=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" e "+a[a.length-1];
const cresce=()=>{const m=op.filter(press),p=pe.find(press)?.dataset.p,n=m.map((b,i)=>i&&!["HIIT","RitBox"].includes(b.dataset.m)?b.dataset.m.toLowerCase():b.dataset.m),q=p?(p=="Manhã"?"de manhã":p=="Tarde"?"à tarde":"à noite"):"";
op.forEach(b=>b.dataset.f.split(",").forEach((i,k)=>{fo[i].style.transitionDelay=press(b)?k*.12+"s":"0s";fo[i].classList.toggle("nasce",viu&&press(b))}));fo[0].classList.toggle("nasce",viu&&!!p);
const t=$("[data-frase]");t.textContent=n.length?lista(n)+(q?", "+q:""):"Escolha pelo menos um treino";t.classList.remove("muda");void t.offsetWidth;t.classList.add("muda");
zap($("[data-monta]"),n.length?`Olá! Vi o site da Senso Vital e quero treinar${q?" "+q:""}. Tenho interesse em: ${lista(n)}. Como funciona?`:PADRAO)};
op.forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",!press(b));viu=true;cresce()});
pe.forEach(b=>b.onclick=()=>{const v=!press(b);pe.forEach(x=>x.setAttribute("aria-pressed",x==b&&v));viu=true;cresce()});
cresce();
// a logo do menu e o WhatsApp aparecem quando a logo grande sai da tela
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".marca"));
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(e.matches(".arv__g"))setTimeout(()=>{viu=true;cresce()},calmo?0:900);if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v]").forEach(e=>olho.observe(e));}
