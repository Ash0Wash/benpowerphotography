'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const LEFT_NAV_ITEMS = [
  { href: '/work/concerts', label: 'Live', match: (p) => p.startsWith('/work/concerts') },
  { href: '/work/portraits', label: 'Portrait', match: (p) => p.startsWith('/work/portraits') },
];

const RIGHT_NAV_ITEMS = [
  { href: '/about', label: 'About', match: (p) => p === '/about' },
  { href: '/contact', label: 'Contact', match: (p) => p === '/contact' },
];

const ALL_NAV_ITEMS = [...LEFT_NAV_ITEMS, ...RIGHT_NAV_ITEMS];

function NavLinkList({ items, pathname, align }) {
  return (
    <ul className={`nav-links nav-links--${align}`}>
      {items.map((item) => (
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
  );
}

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
        <nav className="nav-inner" aria-label="Primary Navigation">
          <NavLinkList items={LEFT_NAV_ITEMS} pathname={pathname} align="left" />

          <Link href="/" className="nav-logo">
            Ben Power
          </Link>

          <NavLinkList items={RIGHT_NAV_ITEMS} pathname={pathname} align="right" />

          <button
            type="button"
            className="mobile-menu-trigger"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
          </button>
        </nav>
      </header>

      {isOpen && (
        <div className="mobile-nav-overlay" role="dialog" aria-label="Mobile Navigation">
          {ALL_NAV_ITEMS.map((item) => (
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
