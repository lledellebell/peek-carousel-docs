import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {GalleryDemo} from './gallery';
import 'peek-carousel/dist/peek-carousel.css';
import './style.css';

const root = document.getElementById('root');
if (!root) {
  throw new Error('Starter root is missing');
}
createRoot(root).render(
  <StrictMode>
    <GalleryDemo />
  </StrictMode>,
);
