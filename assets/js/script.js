const $=s=>document.querySelector(s),all=s=>document.querySelectorAll(s);
const sb=$('[data-sidebar]');$('[data-sidebar-btn]').onclick=()=>sb.classList.toggle('active');
const root=document.documentElement;try{if(localStorage.theme==='light')root.classList.add('light')}catch(e){}
$('#theme').onclick=()=>{const l=root.classList.toggle('light');try{localStorage.theme=l?'light':'dark'}catch(e){}};
const dl=$('dialog');all('[data-view]').forEach(b=>b.onclick=()=>{$('#view').innerHTML=b.querySelector('.ph').outerHTML;$('#cap').textContent=b.dataset.view;dl.showModal()});
const q=$('#search');if(q)q.oninput=()=>all('.pubs li').forEach(li=>li.style.display=li.textContent.toLowerCase().includes(q.value.toLowerCase())?'':'none');
const f=$('#contact');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);location.href='mailto:Sanjayadahal2015@gmail.com?subject='+encodeURIComponent('Website message from '+d.get('name'))+'&body='+encodeURIComponent(d.get('message')+'\n\n'+d.get('email'))};