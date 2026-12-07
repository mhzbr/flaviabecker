const WA='https://api.whatsapp.com/message/UMXWGCYZJ6G2K1';
const nav=document.querySelector('#nav'),menu=document.querySelector('#menuBtn');
menu.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menu.classList.toggle('active',opened);menu.setAttribute('aria-expanded',String(opened));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.classList.remove('active');menu.setAttribute('aria-expanded','false');}));
document.querySelector('#year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-service]').forEach(el=>el.addEventListener('click',()=>{document.querySelector('#servico').value=el.dataset.service;}));
// Link oficial informado pelo cliente: link curto de mensagem sem número exposto.
// Diferentemente de wa.me/?text, esse formato pode ignorar mensagens pré-preenchidas.
// Portanto, abre o link oficial sem anexar parâmetros não documentados.
document.querySelector('#contactForm').addEventListener('submit',e=>{e.preventDefault();const nome=document.querySelector('#nome').value.trim(),servico=document.querySelector('#servico').value; if(!nome||!servico)return; window.open(WA,'_blank','noopener,noreferrer'); const b=e.currentTarget.querySelector('button');b.innerHTML='WhatsApp aberto em nova aba <span>↗</span>';setTimeout(()=>b.innerHTML='Conversar no WhatsApp <span>↗</span>',4500);});

document.querySelectorAll('.gallery-filter').forEach(b=>b.addEventListener('click',()=>{const cat=b.dataset.filter;document.querySelectorAll('.gallery-filter').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});document.querySelectorAll('.gallery-card').forEach(card=>{card.hidden=cat!=='todos'&&card.dataset.category!==cat})}));

// Acessibilidade: preferência salva apenas no próprio navegador.
(function(){
 const root=document.documentElement, toggle=document.getElementById('a11yToggle'), panel=document.getElementById('a11yPanel');
 const options={a11yLarge:'a11y-large',a11yContrast:'a11y-contrast',a11yMotion:'a11y-no-motion'};
 function setOption(id,enabled){
  root.classList.toggle(options[id],enabled);
  document.getElementById(id).setAttribute('aria-pressed',String(enabled));
  try{localStorage.setItem('flavia-'+id,String(enabled))}catch(e){}
 }
 for(const id of Object.keys(options)){
  try{setOption(id,localStorage.getItem('flavia-'+id)==='true')}catch(e){setOption(id,false)}
  document.getElementById(id).addEventListener('click',()=>setOption(id,!root.classList.contains(options[id])));
 }
 function close(){panel.hidden=true;toggle.setAttribute('aria-expanded','false')}
 toggle.addEventListener('click',()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden));});
 document.getElementById('a11yReset').addEventListener('click',()=>Object.keys(options).forEach(id=>setOption(id,false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){close();toggle.focus()}});
 document.addEventListener('click',e=>{if(!e.target.closest('.a11y-toolbar'))close()});
})();
