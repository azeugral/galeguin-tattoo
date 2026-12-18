(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const solta=r=>{$$('[data-srcset]',r).forEach(s=>{s.srcset=s.dataset.srcset;s.removeAttribute('data-srcset')});$$('img[data-src]',r).forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')})};
// hero: letreiro acende -> neon no ombro -> foco na peça -> apaga e troca
const hero=$('[data-hero]'),palco=$('.palco'),P=$$('.peca');let at=0,visivel=true;
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const pronta=p=>Promise.all($$('img',p).map(i=>i.decode().catch(()=>{})));
const foco=(p,v)=>{p.classList.toggle('foco',v);palco.classList.toggle('foco',v)};
(async()=>{
 await Promise.race([pronta(P[0]),espera(1500)]);
 hero.classList.add('aceso');await espera(calmo?0:420);
 P[0].classList.add('neon','vive');await espera(calmo?0:620);foco(P[0],true);
 if(calmo)return;
 await espera(1200);$$('[data-depois]').forEach(solta);
 for(;;){
  await espera(4300);while(!visivel||document.hidden)await espera(400);
  const n=P[(at+1)%P.length],a=P[at];await pronta(n);
  foco(a,false);await espera(850);
  n.classList.add('neon','vive');a.classList.remove('neon');await espera(800);
  a.classList.remove('vive');foco(n,true);at=(at+1)%P.length}
})();
new IntersectionObserver(e=>visivel=e[0].isIntersecting,{threshold:.15}).observe(hero);
// topo
const topo=$('[data-topo]'),flu=$('.flutua'),marcar=$('#marcar');
const rola=()=>{topo.classList.toggle('rolou',scrollY>30);flu.classList.toggle('ver',scrollY>innerHeight*.8&&marcar.getBoundingClientRect().top>innerHeight)};
addEventListener('scroll',rola,{passive:true});rola();
const mb=$('[data-menu]'),menu=$('#menu');
const abreMenu=v=>{menu.classList.toggle('aberto',v);mb.setAttribute('aria-expanded',v);mb.textContent=v?'Fechar':'Menu';topo.classList.toggle('rolou',v||scrollY>30)};
mb.addEventListener('click',()=>abreMenu(!menu.classList.contains('aberto')));
$$('a',menu).forEach(a=>a.addEventListener('click',()=>abreMenu(false)));
// trabalhos
const obras=$$('.obra'),mais=$('[data-mais]');let filtro='todos',todas=false;
const aplica=()=>{let n=0;obras.forEach(o=>{const ok=filtro==='todos'||o.dataset.cat===filtro;if(ok)n++;o.hidden=!ok||(!todas&&n>24)});mais.parentElement.hidden=todas||n<=24};
$$('[data-filtro]').forEach(b=>b.addEventListener('click',()=>{$$('[data-filtro]').forEach(x=>x.setAttribute('aria-pressed',x===b));filtro=b.dataset.filtro;todas=false;aplica()}));
mais.addEventListener('click',()=>{todas=true;aplica()});aplica();
let soltou=false;const grade=$('.grade'),g=()=>{if(!soltou){soltou=true;solta(grade)}};
setTimeout(g,2600);['scroll','pointerdown','keydown'].forEach(e=>addEventListener(e,g,{once:true,passive:true}));
// ampliar
const cx=$('[data-caixa]'),ci=$('[data-ci]');let i0=0,volta=null;
const vis=()=>obras.filter(o=>!o.hidden).map(o=>$('button',o));
const abre=i=>{const l=vis();i0=(i+l.length)%l.length;const b=l[i0];ci.src=b.dataset.grande;ci.alt=b.dataset.titulo;$('[data-ct]').textContent=b.dataset.titulo;$('[data-ce]').textContent=b.dataset.estilo;cx.hidden=false;document.body.style.overflow='hidden'};
const fecha=()=>{cx.hidden=true;document.body.style.overflow='';volta&&volta.focus({preventScroll:true})};
obras.forEach(o=>$('button',o).addEventListener('click',e=>{volta=e.currentTarget;abre(vis().indexOf(volta));$('[data-fechar]').focus()}));
$('[data-fechar]').addEventListener('click',fecha);$('[data-ant]').addEventListener('click',()=>abre(i0-1));$('[data-prox]').addEventListener('click',()=>abre(i0+1));
cx.addEventListener('click',e=>{if(e.target===cx)fecha()});
addEventListener('keydown',e=>{if(cx.hidden)return;if(e.key==='Escape')fecha();if(e.key==='ArrowLeft')abre(i0-1);if(e.key==='ArrowRight')abre(i0+1)});
const ideia=$('#f-ideia');
$('[data-quero]').addEventListener('click',()=>{const b=vis()[i0];ideia.value='Quero uma no estilo de "'+b.dataset.titulo+'", que vi no site. '+ideia.value.replace(/^Quero uma no estilo de "[^"]*", que vi no site\. /,'');fecha();marcar.scrollIntoView({behavior:'smooth'})});
$('[data-cobrir]').addEventListener('click',()=>{$('input[value="Sim, de tatuagem"]').checked=true});
// pedido -> WhatsApp
const f=$('#form');
f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f),nome=(d.get('nome')||'').trim(),er=$('.erro',f);
 er.hidden=!!nome;if(!nome){$('#f-nome').focus();return}
 const L=['Olá, Galeguin! Sou *'+nome+'* e quero um orçamento.'],add=(r,v)=>{v=(v||'').trim();if(v)L.push('*'+r+':* '+v)};
 add('Estilo',d.get('estilo'));add('Cobertura',d.get('cobertura'));add('Local',d.get('local'));add('Tamanho',d.get('tamanho'));add('Disponibilidade',d.get('disp'));add('Ideia',d.get('ideia'));
 L.push('','(pedido enviado pelo site)');window.open('https://wa.me/558399904979?text='+encodeURIComponent(L.join('\n')),'_blank','noopener')});
// entrada
if(!calmo){const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ok');io.unobserve(x.target)}}),{rootMargin:'0px 0px -6% 0px'});
 $$('.cab,.cobs>li,.passos>li,.quem>*,.lugar>*,.etapas,.form').forEach(el=>{el.classList.add('sobe');io.observe(el)})}
})();
