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
// a logo do menu e o WhatsApp aparecem quando a logo grande sai da tela
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".marca"));
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -6% 0px"});
$$("[data-v]").forEach(e=>olho.observe(e));}
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
