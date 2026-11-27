
window.__notiMovil=function(){ let n=document.getElementById('noti-movil');
  if(!n){ n=document.createElement('a'); n.id='noti-movil'; n.className='noti-movil'; n.target='_blank'; n.rel='noopener';
    n.href='https://wa.me/34663942172?text='+encodeURIComponent('Hola, he probado mi logo en la web y quiero patrocinar la Fight2One 13');
    n.innerHTML='<img src="'+(window.__NOTI_ICONO||'logo.jpg')+'" alt=""><div class="c"><div class="app">Fight2One<span>ahora</span></div><b>Así se vería tu marca el 13 de marzo 🔥</b><p>Toca aquí y escríbenos por WhatsApp para patrocinar la F2ONE 13.</p></div>';
    document.body.appendChild(n);
    let y0=null; n.addEventListener('touchstart',e=>{ y0=e.touches[0].clientY; },{passive:true}); n.addEventListener('touchmove',e=>{ if(y0!==null&&e.touches[0].clientY-y0<-25){ n.classList.remove('on'); y0=null; } },{passive:true}); }
  n.classList.remove('on'); void n.offsetWidth; n.classList.add('on'); clearTimeout(n._t); n._t=setTimeout(()=>n.classList.remove('on'),12000); };
