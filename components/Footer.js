import Link from 'next/link';
import Image from 'next/image';
import { navLinks, site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-3">
        <div>
          <Image src="/logo.png" alt="SHAKTIV OVERSEAS" width={1159} height={845} className="h-16 w-auto brightness-0 invert" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            Direct manufacturer of cast LLDPE stretch film for UK and European distribution.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-bold uppercase tracking-wideish text-gold">Pages</h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/80 hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <h2 className="text-sm font-bold uppercase tracking-wideish text-gold">Contact</h2>
          <ul className="mt-4 space-y-3 text-white/80">
            <li>UK Sales (London): {site.phoneUK}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
            </li>
            <li>Export Operations: {site.indiaLocation}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} SHAKTIV OVERSEAS. All rights reserved.</span>
          <span>100% Virgin LLDPE · Recyclable Code #4</span>
        </div>
      </div>
    </footer>
  );
}
