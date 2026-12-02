'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Drawer } from 'vaul';
import { Menu, Search, X } from 'lucide-react';
import ArchiveSearchModal from './ArchiveSearchModal';

const NAV_ITEMS = [
  { href: '/work', label: 'Work', match: (p) => p.startsWith('/work') },
  { href: '/about', label: 'About', match: (p) => p === '/about' },
  { href: '/contact', label: 'Contact', match: (p) => p === '/contact' },
  { href: '/services', label: 'Services', match: (p) => p === '/services' },
];

export default function ClientNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  const openSearchFromDrawer = () => {
    setIsOpen(false);
    setSearchOpen(true);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <Link href="/" className="nav-logo">Ben Power</Link>

          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={`nav-link ${item.match(pathname) ? 'active' : ''}`}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="nav-socials">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="nav-social-link"
              aria-label="Search archive galleries (Ctrl+K)"
              title="Search archive (Ctrl+K)"
            >
              <Search size={17} strokeWidth={1.6} />
            </button>

            <a
              href="https://instagram.com/benpowerphoto"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-social-link"
              aria-label="Instagram (@benpowerphoto)"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-trigger"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
          </button>
        </div>
      </nav>

      {/* Vaul tactile bottom sheet navigation on mobile */}
      <Drawer.Root open={isOpen} onOpenChange={setIsOpen}>
        <Drawer.Portal>
          <Drawer.Overlay className="vaul-overlay" />
          <Drawer.Content className="vaul-drawer">
            <div className="vaul-handle" aria-hidden="true" />
            <Drawer.Title className="sr-only">Site Navigation</Drawer.Title>
            <Drawer.Description className="sr-only">
              Navigate between services, portfolio galleries, about page, and booking inquiries.
            </Drawer.Description>

            <nav className="vaul-nav-links" aria-label="Mobile Navigation">
              <Link href="/" onClick={closeMenu} className={`vaul-nav-link ${pathname === '/' ? 'active' : ''}`}>Home</Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`vaul-nav-link ${item.match(pathname) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="vaul-nav-actions">
              <button type="button" onClick={openSearchFromDrawer} className="vaul-action-btn">
                <Search size={15} strokeWidth={1.6} aria-hidden="true" />
                Search Archive
              </button>
              <a
                href="https://instagram.com/benpowerphoto"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-text-link"
              >
                @benpowerphoto ↗
              </a>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>

      <ArchiveSearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
