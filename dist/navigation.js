const sections = Array.from(document.querySelectorAll('main > section'));
const navigationLinks = Array.from(document.querySelectorAll('nav a'));
const sectionIds = new Set(navigationLinks.map(link => link.hash.slice(1)));
const serviceIds = new Set(['soukromi-vcelari', 'firemni-zakaznici']);
function showSection() {
  const requestedSection = window.location.hash.slice(1);
  const selectedSection = requestedSection === 'sluzby' ? 'soukromi-vcelari'
    : sectionIds.has(requestedSection) ? requestedSection : 'o-nas';
  const visibleSection = serviceIds.has(selectedSection) ? 'sluzby' : selectedSection;
  for (const section of sections) section.hidden = section.id !== visibleSection;
  for (const audience of document.querySelectorAll('.service-audience')) {
    audience.hidden = audience.id !== selectedSection;
  }
  for (const link of navigationLinks) {
    if (link.hash === '#' + selectedSection) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showSection);
showSection();const menuButtons = Array.from(document.querySelectorAll('.nav-toggle'));
function closeMenus() {
  for (const button of menuButtons) {
    button.setAttribute('aria-expanded', 'false');
    document.getElementById(button.getAttribute('aria-controls')).hidden = true;
  }
}
for (const button of menuButtons) {
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    closeMenus();
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  });
}
function markMenu() {
  for (const button of menuButtons) {
    const menu = document.getElementById(button.getAttribute('aria-controls'));
    button.dataset.active = String(Boolean(menu.querySelector('[aria-current="page"]')));
  }
  closeMenus();
}
document.addEventListener('click', event => { if (!event.target.closest('.nav-group')) closeMenus(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { const active = menuButtons.find(button => button.getAttribute('aria-expanded') === 'true'); closeMenus(); if (active) active.focus(); } });
for (const link of navigationLinks) link.addEventListener('click', closeMenus);
window.addEventListener('hashchange', markMenu);
markMenu();
