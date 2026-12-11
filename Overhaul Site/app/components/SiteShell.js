'use client';

import { usePathname } from 'next/navigation';
import ClientNav from './ClientNav';
import ScrollToTop from './ScrollToTop';

export default function SiteShell({ children }) {
  const pathname = usePathname();
  const isSplash = pathname === '/';

  if (isSplash) {
    return <main className="main-splash">{children}</main>;
  }

  return (
    <>
      <ClientNav />
      <main className="main-inner">{children}</main>
      <ScrollToTop />
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-links">
            <a href="mailto:contact@benpowerphotography.com" className="footer-link">
              contact@benpowerphotography.com
            </a>
            <a
              href="https://instagram.com/benpowerphoto"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              @benpowerphoto
            </a>
            <a
              href="https://notonstage.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Not On Stage
            </a>
          </div>
          <div className="footer-copy">
            {`© ${new Date().getFullYear()} Ben Power`}
          </div>
        </div>
      </footer>
    </>
  );
}
