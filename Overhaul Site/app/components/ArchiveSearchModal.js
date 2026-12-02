'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import * as Dialog from '@radix-ui/react-dialog';
import { Command } from 'cmdk';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { concerts, portraits } from '../../lib/archiveData';

const QUICK_ROUTES = [
  { label: 'Tour Packages & Rates', href: '/services', meta: '$450–$1,200+' },
  { label: 'Book a Shoot or Tour Stop', href: '/contact', meta: 'Direct Inquiry' },
  { label: 'All Work Overview', href: '/work', meta: 'Portfolio' },
  { label: 'Street Photography', href: '/work/street-photography', meta: '30+ Photos' },
  { label: 'Cars', href: '/work/cars', meta: '20 Photos' },
  { label: 'About Ben Power', href: '/about', meta: 'Los Angeles & SD' },
];

export default function ArchiveSearchModal({ open, onOpenChange }) {
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const navigateTo = (href) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="cmdk-overlay" />
        <Dialog.Content className="cmdk-dialog">
          <Dialog.Title className="sr-only">Search Portfolio Archive</Dialog.Title>
          <Dialog.Description className="sr-only">
            Jump directly to any concert gallery, portrait session, or studio page.
          </Dialog.Description>
          <Command label="Archive Search" className="cmdk-root">
            <div className="cmdk-input-wrap">
              <Search size={16} strokeWidth={1.75} className="cmdk-search-icon" aria-hidden="true" />
              <Command.Input
                placeholder="Search artists, shows, portraits, or booking..."
                className="cmdk-input"
              />
              <Dialog.Close asChild>
                <button type="button" className="cmdk-close-btn" aria-label="Close search">
                  <X size={16} strokeWidth={1.75} />
                </button>
              </Dialog.Close>
            </div>

            <Command.List className="cmdk-list">
              <Command.Empty className="cmdk-empty">
                No matching galleries found.
              </Command.Empty>

              <Command.Group heading="Pages & Booking" className="cmdk-group">
                {QUICK_ROUTES.map((item) => (
                  <Command.Item
                    key={item.href}
                    value={`${item.label} ${item.meta}`}
                    onSelect={() => navigateTo(item.href)}
                    className="cmdk-item"
                  >
                    <span>{item.label}</span>
                    <span className="cmdk-item-meta">
                      {item.meta}
                      <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="Concerts" className="cmdk-group">
                {concerts.map((c) => (
                  <Command.Item
                    key={c.slug}
                    value={`concert ${c.name} ${c.slug}`}
                    onSelect={() => navigateTo(`/work/concerts/${c.slug}`)}
                    className="cmdk-item"
                  >
                    <span>{c.name}</span>
                    <span className="cmdk-item-meta">Concert</span>
                  </Command.Item>
                ))}
              </Command.Group>

              <Command.Group heading="Portraits & Events" className="cmdk-group">
                {portraits.map((p) => (
                  <Command.Item
                    key={p.slug}
                    value={`portrait ${p.name} ${p.slug}`}
                    onSelect={() => navigateTo(`/work/portraits/${p.slug}`)}
                    className="cmdk-item"
                  >
                    <span>{p.name}</span>
                    <span className="cmdk-item-meta">Portrait</span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
