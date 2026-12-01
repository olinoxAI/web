const nav = document.querySelector('.main-nav');
const menuButton = document.querySelector('.menu-toggle');
const contactTrigger = document.querySelector('.contact-trigger');
const phonePopover = document.querySelector('.phone-popover');

function setPhoneVisible(visible) {
  phonePopover.classList.toggle('is-visible', visible);
  phonePopover.setAttribute('aria-hidden', String(!visible));
}

contactTrigger.addEventListener('mouseenter', () => setPhoneVisible(true));
contactTrigger.addEventListener('mouseleave', () => setPhoneVisible(false));
contactTrigger.addEventListener('focus', () => setPhoneVisible(true));
phonePopover.addEventListener('mouseenter', () => setPhoneVisible(true));
phonePopover.addEventListener('mouseleave', () => setPhoneVisible(false));
phonePopover.addEventListener('focus', () => setPhoneVisible(true));

document.addEventListener('focusin', (event) => {
  if (!contactTrigger.contains(event.target) && !phonePopover.contains(event.target)) {
    setPhoneVisible(false);
  }
});

contactTrigger.addEventListener('click', (event) => {
  if (window.matchMedia('(hover: none)').matches && !phonePopover.classList.contains('is-visible')) {
    event.preventDefault();
    setPhoneVisible(true);
  }
});

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    if (link !== contactTrigger || !window.matchMedia('(hover: none)').matches) {
      nav.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
});
const form=document.querySelector('#demande');form.hidden=false;
document.querySelector('#partner').addEventListener('click',()=>{form.querySelector('[value="Devenir partenaire VanKAD"]').checked=true});
form.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(form),lines=[...new Set(d.keys())].map(k=>[k,d.getAll(k).filter(Boolean).join(', ')]).filter(x=>x[1]).map(x=>x.join(' : '));location.href='mailto:contact@vankad.fr?subject='+encodeURIComponent(d.get('Objet')||'Demande VanKAD Protect')+'&body='+encodeURIComponent(lines.join('\r\n'))});

/* Sur petit écran, navigation tactile native et commandes équivalentes. */
document.querySelectorAll('.brands, .case > div').forEach((track,n)=>{
 const slides=Array.from(track.children), mobile=matchMedia('(max-width:720px)');
 const label=n===0?'Marques':track.parentElement.querySelector('h3').textContent;
 track.classList.add('carousel-track');track.id='galerie-'+n;
 const nav=document.createElement('nav');nav.className='carousel-nav';nav.setAttribute('aria-label','Parcourir : '+label);
 const status=document.createElement('span');status.setAttribute('role','status');
 const button=(dir)=>{const b=document.createElement('button');b.type='button';b.textContent=dir<0?'←':'→';b.setAttribute('aria-label',dir<0?'Précédent : '+label:'Suivant : '+label);b.setAttribute('aria-controls',track.id);b.onclick=()=>go(nearest()+dir);return b};
 const prev=button(-1),next=button(1);nav.append(prev,status,next);track.after(nav);
 const dist=el=>el.getBoundingClientRect().left-track.getBoundingClientRect().left;
 const nearest=()=>slides.reduce((i,el,j)=>Math.abs(dist(el))<Math.abs(dist(slides[i]))?j:i,0);
 function go(i){const el=slides[Math.max(0,Math.min(slides.length-1,i))];track.scrollBy({left:dist(el),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}
 function update(){if(!mobile.matches)return;const i=nearest();prev.disabled=i===0;next.disabled=i===slides.length-1;const t=(n===0?'Marque ':'Étape ')+(i+1)+' sur '+slides.length;if(status.textContent!==t)status.textContent=t}
 track.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
});
