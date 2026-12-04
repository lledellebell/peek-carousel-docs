import PeekCarousel from 'peek-carousel';
import 'peek-carousel/dist/peek-carousel.css';
import './style.css';

const host = document.querySelector('#gallery');
const toggle = document.querySelector('.starter__toggle');
if (!host || !toggle) {
  throw new Error('Starter markup is missing');
}

function createGallery(element) {
  return new PeekCarousel(element, {
    layoutMode: 'stack',
    startIndex: 0,
    autoRotate: false,
    enableWheel: false,
  });
}

let carousel = createGallery(host);
toggle.addEventListener('click', () => {
  if (carousel) {
    carousel.destroy();
    carousel = undefined;
    host.hidden = true;
  } else {
    host.hidden = false;
    carousel = createGallery(host);
  }
  toggle.textContent = carousel ? 'Hide gallery' : 'Show gallery';
  toggle.setAttribute('aria-pressed', String(Boolean(carousel)));
});
