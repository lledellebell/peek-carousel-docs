import type {ReactNode} from 'react';
import 'peek-carousel/dist/peek-carousel.css';
import './style.css';

export const metadata = {title: 'PeekCarousel Next.js starter'};

export default function Layout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
