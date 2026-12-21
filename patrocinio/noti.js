
window.__notiMovil=function(){ let n=document.getElementById('noti-movil');
  if(!n){ n=document.createElement('div'); n.id='noti-movil'; n.className='noti-movil'; n.setAttribute('role','status');
    const wa='https://wa.me/34663942172?text='+encodeURIComponent('Hola, he probado mi logo en la web y quiero el dossier de patrocinio de la Fight2One 13');
    n.innerHTML='<button class="x" aria-label="Cerrar">✕</button><div class="fila"><img src="'+(window.__NOTI_ICONO||'logo.jpg')+'" alt=""><div class="c"><div class="app">Fight2One<span>ahora</span></div><b>Así se vería tu marca el 13 de marzo 🔥</b><p>Pide el dossier y te contamos cómo patrocinar la F2ONE 13.</p></div></div><a class="acc" href="/dossier/F2ONE-13-dossier-patrocinio.pdf" download="F2ONE 13 - Dossier de patrocinio.pdf">Descargar dossier</a>';
    document.body.appendChild(n);
    n.querySelector('.x').addEventListener('click',()=>n.classList.remove('on'));
    let y0=null; n.addEventListener('touchstart',e=>{ y0=e.touches[0].clientY; },{passive:true}); n.addEventListener('touchmove',e=>{ if(y0!==null&&e.touches[0].clientY-y0<-30){ n.classList.remove('on'); y0=null; } },{passive:true}); }
  n.classList.add('on'); };
