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
