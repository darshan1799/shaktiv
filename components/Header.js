'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navLinks } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label="SHAKTIV OVERSEAS home" className="flex shrink-0 items-center">
          <Image src="/logo.png" alt="SHAKTIV OVERSEAS" width={1159} height={845} className="h-12 w-auto lg:h-14" priority />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`border-b-2 pb-1 text-[15px] font-semibold transition-colors ${
                      active ? 'border-gold text-charcoal' : 'border-transparent text-charcoal/70 hover:text-charcoal'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <Link href="/contact?intent=sample" className="btn-outline whitespace-nowrap px-4 py-2.5 text-sm">
            Order Free Sample Kit
          </Link>
          <Link href="/contact?intent=quote" className="btn-primary whitespace-nowrap px-4 py-2.5 text-sm">
            Get CIF UK Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="rounded-md border border-charcoal/20 p-2.5 lg:hidden"
        >
          <span className="sr-only">Toggle menu</span>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-charcoal/10 bg-white lg:hidden">
          <ul className="container-x flex flex-col py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="block py-3 font-semibold text-charcoal">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-x grid gap-3 pb-6 sm:grid-cols-2">
            <Link href="/contact?intent=sample" onClick={() => setOpen(false)} className="btn-outline">
              Order Free Sample Kit
            </Link>
            <Link href="/contact?intent=quote" onClick={() => setOpen(false)} className="btn-primary">
              Get CIF UK Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
