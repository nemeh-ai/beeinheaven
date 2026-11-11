const sections = Array.from(document.querySelectorAll('main > section'));
const navigationLinks = Array.from(document.querySelectorAll('nav a'));
const sectionIds = new Set(navigationLinks.map(link => link.hash.slice(1)));

function showSection() {
  const requestedSection = window.location.hash.slice(1);
  const selectedSection = requestedSection === 'slovinsko'
    ? 'vcelnice'
    : sectionIds.has(requestedSection) ? requestedSection : 'o-nas';

  for (const section of sections) {
    section.hidden = section.id !== selectedSection
      && !(selectedSection === 'vcelnice' && section.id === 'slovinsko');
  }

  for (const link of navigationLinks) {
    if (link.hash === '#' + selectedSection) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', showSection);
showSection();
