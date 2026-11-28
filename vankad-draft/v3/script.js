'use strict';
const zones = Array.from(document.querySelectorAll('.zone'));
const chooser = document.querySelector('.chooser');
const controls = zones.map(zone => {
  const btn = document.createElement('button'), code = document.createElement('span');
  btn.type = 'button'; btn.setAttribute('aria-controls', zone.id);
  code.textContent = zone.dataset.code; code.setAttribute('aria-hidden','true');
  btn.append(code, document.createTextNode(zone.dataset.label)); chooser.append(btn);
  btn.addEventListener('click', () => showZone(zone));
  return btn;
});
function showZone(target) {
  zones.forEach((zone, i) => {
    zone.hidden = zone !== target;
    controls[i].setAttribute('aria-pressed', String(zone === target));
  });
}
function syncZone() {
  const target = zones.find(zone => '#' + zone.id === location.hash);
  if (target) showZone(target);
}
showZone(zones[0]); syncZone();
window.addEventListener('hashchange', syncZone);
document.querySelectorAll('.pin').forEach(pin => pin.addEventListener('click', () => {
  const target = document.querySelector(pin.hash);
  showZone(target); target.tabIndex = -1; target.focus({preventScroll:true});
}));
const contact = document.querySelector('.contact-nav');
const opener = document.querySelector('#showphone'), phone = document.querySelector('#phonebox');
opener.hidden = false;
let pinned = false;
function openPhone(open) { phone.hidden = !open; opener.setAttribute('aria-expanded', String(open)); }
contact.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') openPhone(true); });
contact.addEventListener('pointerleave', () => { if (!pinned && !contact.contains(document.activeElement)) openPhone(false); });
opener.addEventListener('click', () => { pinned = !pinned; openPhone(pinned); });
function closePhone() { pinned = false; openPhone(false); }
document.addEventListener('pointerdown', e => { if (!contact.contains(e.target)) closePhone(); });
contact.addEventListener('focusout', e => { if (!contact.contains(e.relatedTarget)) closePhone(); });
phone.addEventListener('click', closePhone);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !phone.hidden) { if (contact.contains(document.activeElement)) opener.focus(); closePhone(); } });
const form = document.querySelector('#brief'), draft = document.querySelector('#draft');
form.hidden = false;
form.addEventListener('input', () => { draft.hidden = true; form.elements.model.setCustomValidity(''); });
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form), model = data.get('model').trim();
  if (!model) { form.elements.model.setCustomValidity('Indiquez le modèle du véhicule.'); form.elements.model.reportValidity(); return; }
  const areas = data.getAll('zone').join(', ') || 'À préciser ensemble';
  const body = ['Bonjour,', '', 'Pouvez-vous vérifier la compatibilité du kit VanKAD Protect pour ce véhicule ?', '', 'Marque et modèle : ' + model, 'Année : ' + (data.get('year').trim() || 'À préciser'), 'Version : ' + (data.get('size').trim() || 'À préciser'), 'Zones souhaitées : ' + areas, '', 'Merci.'].join('\r\n');
  const message = document.querySelector('#msg'); message.value = body;
  document.querySelector('#mail').href = 'mailto:contact@vankad.fr?subject=' + encodeURIComponent('Compatibilité Protect : ' + model) + '&body=' + encodeURIComponent(body);
  draft.hidden = false; message.focus();
});
