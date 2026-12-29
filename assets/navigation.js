// Browsers list local folders instead of serving their default document.
function pageUrl(href) {
  const url = new URL(href, document.baseURI);
  if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
    url.pathname += 'index.html';
  }
  return url.href;
}

if (location.protocol === 'file:') {
  for (const link of document.links) {
    if (link.protocol === 'file:' && link.pathname.endsWith('/')) {
      link.href = pageUrl(link.href);
    }
  }
}

if (document.getElementById('home')) {
  // Keep bookmarked sections working after moving them to their own pages.
  const movedSections = {
    '#team': 'about/#team',
    '#day': 'about/#day',
    '#gallery': 'gallery/',
    '#activities': 'gallery/',
    '#learning': 'curriculum/',
    '#framework': 'curriculum/#framework'
  };
  function followMovedSection() {
    const destination = movedSections[location.hash];
    if (destination) location.replace(pageUrl(destination));
  }
  followMovedSection();
  window.addEventListener('hashchange', followMovedSection);
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
if (menuToggle && navigation) {
  menuToggle.hidden = false;


  function setMenu(open) {
    navigation.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? 'Close' : 'Menu';
  }

  menuToggle.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menuToggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  document.querySelector('.site-header').addEventListener('focusout', event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
  });
  window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));
}
