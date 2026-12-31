'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { navLinks, site } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    try { setLight(localStorage.getItem('theme') === 'light'); } catch {}
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
  }, [light]);

  useEffect(() => {
    setOpen(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('entered');
          observer.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -4%' });
    const items = document.querySelectorAll('main [data-reveal], main > section:not(.hero):not(.process) > .container-x, main > section.container-x > *');
    items.forEach(item => {
      item.classList.add('reveal');
      observer.observe(item);
    });
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header className={`mast ${compact || open || pathname !== '/' ? 'solid' : ''}`}
        onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
        <div className="container-x flex items-center justify-between gap-4">
          <Link href="/" className="brand" onClick={() => setOpen(false)}>
            <span className="emblem" /> <span>Shaktiv<small>Overseas</small></span>
          </Link>
          <nav aria-label="Main" id="navigation" className={open ? 'expanded' : ''}>
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}
                onClick={() => setOpen(false)}>{label}</Link>
            ))}
            <Link href="/contact?intent=sample" onClick={() => setOpen(false)} className="lg:hidden">Free sample kit</Link>
          </nav>
          <div className="flex items-center gap-3">
            <button className="round" aria-label="Light theme" aria-pressed={light} onClick={() => {
              setLight(!light);
              try { localStorage.setItem('theme', light ? 'dark' : 'light'); } catch {}
            }}>{light ? '☾' : '☼'}</button>
            <Link className="btn-primary hidden sm:inline-flex" href="/contact?intent=quote" onClick={() => setOpen(false)}>Get a quote →</Link>
            <button className="round lg:hidden" aria-label="Toggle menu" aria-expanded={open} aria-controls="navigation"
              onClick={() => setOpen(!open)}>{open ? '×' : '☰'}</button>
          </div>
        </div>
      </header>
      <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="whatsapp" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="27" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M4 17a9 9 0 1 1 3 3l-5 1z"/>
          <path fill="currentColor" stroke="none" d="M8 7q1-1 2 1l1 2-1.4 1.4q1 2 3.7 3l1.2-1.5 2.9 1.4q.6 3-3 2.8-6-2-7-7Q7 8 8 7"/>
        </svg>
      </a>
    </>
  );
}
