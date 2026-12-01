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
document.querySelector('#partner').addEventListener('click',()=>{form.elements.Objet.value="Devenir partenaire VanKAD"});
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

/* Un clic sur un modèle prépare la demande avec les bonnes références. */
document.querySelectorAll('[data-make]').forEach(a=>a.addEventListener('click',()=>{
 form.elements.namedItem('Véhicule').value=a.dataset.make+' '+a.dataset.model;
 
 form.elements.Objet.value="Obtenir un devis";
}));
document.querySelectorAll('.case').forEach(c=>{
 const track=c.querySelector('.carousel-track'),nav=c.querySelector('.carousel-nav'),details=document.createElement('details'),summary=document.createElement('summary');
 summary.textContent='Voir les '+track.children.length+' étapes';details.append(summary,track,nav);c.append(details);
 details.addEventListener('toggle',()=>{if(details.open)track.dispatchEvent(new Event('scroll'))});
});
const catalog=document.querySelector('.brands'),cards=[...catalog.children],box=document.createElement('div'),select=document.createElement('select'),lab=document.createElement('label');
lab.htmlFor=select.id='marque-filtre';lab.textContent='Trouver une marque';box.className='catalog-box';select.className='catalog-select';select.add(new Option('Toutes les marques',''));cards.forEach(c=>select.add(new Option(c.querySelector('h3').textContent)));box.append(lab,select);catalog.before(box);
function filterBrands(){const mobile=matchMedia('(max-width:720px)').matches;cards.forEach(c=>c.hidden=!!select.value&&!mobile&&c.querySelector('h3').textContent!==select.value);catalog.classList.toggle('filtering',!!select.value&&!mobile);if(mobile&&select.value){const c=cards.find(c=>c.querySelector('h3').textContent===select.value);catalog.scrollLeft+=c.getBoundingClientRect().left-catalog.getBoundingClientRect().left}}
select.addEventListener('change',filterBrands);matchMedia('(max-width:720px)').addEventListener('change',filterBrands);
catalog.addEventListener('scroll',()=>{if(matchMedia('(max-width:720px)').matches){const left=catalog.getBoundingClientRect().left;const nearest=cards.reduce((a,b)=>Math.abs(a.getBoundingClientRect().left-left)<Math.abs(b.getBoundingClientRect().left-left)?a:b);select.value=nearest.querySelector('h3').textContent}},{passive:true});

const family=document.querySelector('.product-grid'),switcher=document.querySelector('.zone-switch'),zones=Array.from(family.children);
family.classList.add('switchable');
zones.forEach((card,i)=>{
 const name=card.querySelector('.card-kicker').textContent,btn=document.createElement('button');
 card.id='protection-'+i;btn.type='button';btn.textContent=name;btn.setAttribute('aria-controls',card.id);
 switcher.append(btn);const link=document.createElement('a');link.textContent='Demander un devis pour cette zone';link.href='#contact';link.className='zone-quote';card.querySelector('div').append(link);
 link.onclick=()=>{const msg=form.elements.Message,line='Zone à protéger : '+name+'.';if(!msg.value.includes(line))msg.value=[msg.value,line].filter(Boolean).join('\n');form.elements.Objet.value="Obtenir un devis"};
 btn.onclick=()=>zones.forEach((c,j)=>{c.hidden=j!==i;switcher.children[j].setAttribute('aria-pressed',String(j===i))});
});switcher.firstElementChild.click();

/* Lecture unique : la scène reste sur la dernière image, sans retour brusque. */
const heroVideo=document.querySelector('.hero-motion');
const motionButton=document.querySelector('.hero-motion-button');
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
let motionTag='play';
function showMotionControl(state){
 motionTag=state;
 motionButton.setAttribute('aria-label',{play:'Lire la vidéo',pause:'Mettre la vidéo en pause',replay:'Rejouer la vidéo'}[state]);
 motionButton.dataset.state=state;
 motionButton.firstElementChild.textContent={play:'▶',pause:'',replay:'↻'}[state];
}
async function playHero(){
 if(!heroVideo.hasAttribute('src'))heroVideo.src=heroVideo.dataset.src;
 if(heroVideo.ended)heroVideo.currentTime=0;
 try{await heroVideo.play()}catch{if(heroVideo.paused)showMotionControl('play')}
}
heroVideo.addEventListener('playing',()=>{heroVideo.parentElement.classList.add('is-playing');showMotionControl('pause')});
heroVideo.addEventListener('pause',()=>showMotionControl(heroVideo.ended?'replay':'play'));
heroVideo.addEventListener('ended',()=>showMotionControl('replay'));
heroVideo.addEventListener('error',()=>{heroVideo.parentElement.classList.remove('is-playing');motionButton.hidden=true});
motionButton.addEventListener('click',()=>{if(motionTag==='pause')heroVideo.pause();else playHero()});
motionPreference.addEventListener('change',()=>{if(motionPreference.matches)heroVideo.pause()});
motionButton.hidden=false;
if(!motionPreference.matches&&!navigator.connection?.saveData)playHero();
