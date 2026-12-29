const filters = document.querySelector('.filters');
const rows = document.querySelectorAll('.photo-row');
const viewer = document.querySelector('dialog');
const photo = document.querySelector('#full-photo');
const links = [...document.querySelectorAll('figure a')];
let visiblePhotos = links;
let current = 0;

filters.hidden = false;
filters.addEventListener('click', event => {
  const choice = event.target.closest('button');
  if (!choice) return;
  const category = choice.dataset.filter;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === choice));
  }
  for (const row of rows) {
    row.hidden = category !== 'all' && row.dataset.category !== category;
  }
  visiblePhotos = links.filter(link => !link.closest('.photo-row').hidden);
});

function showPhoto(index) {
  current = (index + visiblePhotos.length) % visiblePhotos.length;
  const link = visiblePhotos[current];
  const title = link.closest('figure').querySelector('figcaption').textContent;
  photo.src = link.href;
  photo.alt = title;
  document.querySelector('#photo-title').textContent = title;
  document.querySelector('#photo-caption').textContent = link.querySelector('img').alt;
  document.querySelector('#photo-count').textContent = (current + 1) + ' / ' + visiblePhotos.length;
}

for (const link of links) {
  link.addEventListener('click', event => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    showPhoto(visiblePhotos.indexOf(link));
    viewer.showModal();
  });
}

document.querySelector('#previous').addEventListener('click', () => showPhoto(current - 1));
document.querySelector('#next').addEventListener('click', () => showPhoto(current + 1));
document.querySelector('#close-photo').addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
