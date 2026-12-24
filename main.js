{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5537988026499?text="+encodeURIComponent(t),nova=a=>{a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>{a.href=wa("Olá! Vi o site da Revigore Fitness e quero saber como começar a treinar.");nova(a)});
$("[data-year]").textContent=new Date().getFullYear();
// títulos: cada palavra salta para o lugar
$$("h2:not(.sr)").forEach(el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.v="";el.replaceChildren(...w.flatMap((x,i)=>{const n=document.createElement("span");n.className="w";n.style.setProperty("--i",i);n.textContent=x;return i?[" ",n]:[n]}))});
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};
bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// arco do dia: 6h na ponta esquerda, 21h na direita
const H=[null,[6,21],[6,21],[6,21],[6,21],[6,21],[8.5,11]],hh=h=>(h|0)+"h"+(h%1?"30":""),pos=h=>{const a=Math.PI*(1-(h-6)/15);return[500+440*Math.cos(a),370-330*Math.sin(a)]};
// fração do comprimento da elipse até a hora h (o arco não é um círculo)
const comp=(()=>{const t=[0];let p=pos(6);for(let i=1;i<=300;i++){const q=pos(6+i/20);t.push(t[i-1]+Math.hypot(q[0]-p[0],q[1]-p[1]));p=q}return h=>t[Math.round((h-6)*20)]/t[300]*150})();
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),+p.hour+p.minute/60]};
const tipo=d=>d==0?"d":d==6?"s":"u";let dia,visto=false;
const desenha=()=>{const[d,h]=agora(),o=dia=="u"?[6,21]:dia=="s"?[8.5,11]:null,ab=$(".ab"),sol=$(".sol");
$$(".abas button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.dia==dia));$("[data-h]").textContent=o?hh(o[0])+" às "+hh(o[1]):"Fechada";$("[data-hs]").textContent=dia=="u"?"De segunda a sexta":dia=="s"?"No sábado":"No domingo";
if(visto&&o){const a=comp(o[0]),b=comp(o[1]);ab.style.strokeDasharray=`${b-a} 400`;ab.style.strokeDashoffset=-a}ab.style.opacity=o&&visto?1:0;
$(".marcas").innerHTML=(o||[6,21]).map((v,i)=>{const[x,y]=pos(v),p=o&&dia=="s";return`<text x="${p?x+(i?0:-52):x}" y="${p?y-(i?34:20):y+36}">${hh(v)}</text>`}).join("");
const on=tipo(d)==dia&&o&&h>=o[0]&&h<o[1];sol.style.opacity=on?1:0;if(on){const[x,y]=pos(h);sol.setAttribute("cx",x);sol.setAttribute("cy",y)}};
const hora=()=>{const[d,h]=agora(),o=H[d],on=!!o&&h>=o[0]&&h<o[1];let s;if(on)s=`até as ${hh(o[1])} de hoje`;else if(o&&h<o[0])s=`abre hoje às ${hh(o[0])}`;else{let k=1;while(!H[(d+k)%7])k++;const n=(d+k)%7;s=(k==1?"abre amanhã":"abre na segunda")+" às "+hh(H[n][0])}
const e=on?"Aberta agora":"Fechada agora";document.body.classList.toggle("on",on);$("[data-est]").textContent=e;$("[data-status]").textContent=s;$("[data-status2]").textContent=e+", "+s;dia??=tipo(d);desenha()};
hora();setInterval(hora,6e4);$$(".abas button").forEach(b=>b.onclick=()=>{dia=b.dataset.dia;desenha()});
// a frase: escolher um treino completa "Revigore ..." e a figura salta
const op=$$(".ops button"),fr=$("[data-frase]"),re=(e,c)=>{e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c)};
const poe=(b,mexe)=>{op.forEach(x=>x.setAttribute("aria-pressed",x==b));const{a,b:c}=b.dataset;$("[data-alvo]").textContent=a+".";$("[data-com]").textContent=c;fr.href=wa(`Olá! Vi o site da Revigore Fitness e quero revigorar ${a} com ${c}. Como funciona?`);if(mexe){re($("[data-alvo]"),"muda");re($(".pula"),"vai")}};
op.forEach(b=>b.onclick=()=>poe(b,true));poe(op[0]);nova(fr);$(".pula").onclick=()=>re($(".pula"),"vai");
// tocar na logo repete a abertura
const lg=$(".topo__l");lg.onclick=()=>lg.getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play()});
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe(lg);
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(e.matches(".arco")){visto=true;desenha()}if(e.matches(".frase__n")&&!calmo)setTimeout(()=>re($(".pula"),"vai"),500);if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});
$$("[data-v]").forEach(e=>olho.observe(e));}
