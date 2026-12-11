'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/work/concerts', label: 'Live', match: (p) => p.startsWith('/work/concerts') },
  { href: '/work/portraits', label: 'Portrait', match: (p) => p.startsWith('/work/portraits') },
  { href: '/about', label: 'About', match: (p) => p === '/about' },
  { href: '/contact', label: 'Contact', match: (p) => p === '/contact' },
];

export default function ClientNav() {
  const [openPath, setOpenPath] = useState(null);
  const pathname = usePathname();
  const isOpen = openPath === pathname;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <Link href="/" className="nav-logo">
            Ben Power
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`nav-link ${item.match(pathname) ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="mobile-menu-trigger"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </div>
      </header>

      {isOpen && (
        <div className="mobile-nav-overlay" role="dialog" aria-label="Mobile Navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenPath(null)}
              className={`mobile-nav-link ${item.match(pathname) ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
