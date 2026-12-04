'use client';

import {useEffect, useRef, useState} from 'react';
import PeekCarousel from 'peek-carousel';

const TITLES = ['Editorial project', 'Studio identity', 'Product story'];

/** Owns one carousel for the lifetime of this DOM host. */
function Gallery() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element) {
      return;
    }
    const carousel = new PeekCarousel(element, {
      layoutMode: 'classic',
      startIndex: 0,
      autoRotate: false,
      enableWheel: false,
    });
    return () => {
      carousel.destroy();
    };
  }, []);

  return (
    <div
      ref={host}
      id="gallery"
      className="peek-carousel starter__gallery"
      role="region"
      aria-label="Portfolio projects"
    >
      <div className="peek-carousel__track">
        {TITLES.map((title) => (
          <div className="peek-carousel__item" key={title}>
            <article className="peek-carousel__figure starter__card">
              <h2>{title}</h2>
              <p>Replace this card with your own content.</p>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Demonstrates cleanup before unmounting and a fresh instance on remount. */
export function GalleryDemo() {
  const [visible, setVisible] = useState(true);
  return (
    <>
      <button
        type="button"
        className="starter__toggle"
        aria-pressed={visible}
        onClick={() => {
          setVisible((previous) => !previous);
        }}
      >
        {visible ? 'Hide gallery' : 'Show gallery'}
      </button>
      {visible && <Gallery />}
    </>
  );
}
