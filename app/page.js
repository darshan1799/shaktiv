import Link from 'next/link';
import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';
import { site } from '@/lib/site';

const stats = [
  { value: '100%', label: 'Virgin LLDPE', detail: '0% fillers · 100% recyclable, Code #4' },
  { value: '150–1000mm', label: 'Custom widths', detail: '17 to 30 microns' },
  { value: 'UK', label: 'Local support', detail: 'London sales representative' },
  { value: 'ISPM-15', label: 'Palletized', detail: '40′ HC container ready · 18–20 MT' },
];

const products = [
  {
    title: 'Hand Cast Stretch Film',
    text: 'Effortless, low-noise unwind with superior one-sided cling for fast manual pallet wrapping. Available in 400mm (16") and 500mm (20") widths with 50mm (2") cores.',
    href: '/products#hand',
    linkLabel: 'View hand film specs',
    image: '/images/hand-stretch.jpg',
    alt: 'Rows of clear hand stretch film rolls with cardboard cores',
  },
  {
    title: 'Machine Cast Stretch Film',
    text: 'High-yield power pre-stretch film (210%+ elongation) built for high-speed semi-automatic and automatic pallet wrappers. High puncture resistance and 99.2% optical clarity.',
    href: '/products#machine',
    linkLabel: 'View machine film specs',
    image: '/images/machine-rolls.jpg',
    alt: 'Clear machine stretch film rolls on a warehouse floor',
  },
];

const reasons = [
  {
    title: 'Guaranteed micron & meterage',
    text: 'Strict ASTM lab-tested thickness (17, 20, 23 micron) and guaranteed net weight, with zero calcium carbonate (CaCO3) fillers.',
    icon: <path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4" />,
  },
  {
    title: 'Custom private labeling',
    text: 'Tailored roll widths, custom-printed corrugated boxes, and core branding designed for UK packaging distributors.',
    icon: <path d="M4 8l8-4 8 4v8l-8 4-8-4V8zm0 0l8 4m0 0l8-4m-8 4v8" />,
  },
  {
    title: 'Seamless CIF UK delivery',
    text: 'Direct container shipments to Felixstowe and London Gateway ports, with complete export documentation and local London support.',
    icon: <path d="M12 3a9 9 0 100 18 9 9 0 000-18zm0 0c2.5 2.6 2.5 15.4 0 18m0-18c-2.5 2.6-2.5 15.4 0 18M3 12h18" />,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        <ImageSlot
          src="/images/film-production.jpg"
          alt="Stretch film winding onto a large roll on the production line"
          className="absolute inset-0 -z-20 opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-charcoal via-charcoal/90 to-charcoal/60" />
        <div className="film-bands absolute inset-0 -z-10" aria-hidden="true" />
        <div className="hero-light-sweep absolute inset-0 -z-10" aria-hidden="true" />

        <div className="container-x grid items-center gap-8 py-10 sm:gap-12 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28 lg:pt-12">
          <div>
            <p className="eyebrow text-gold">Direct manufacturer export to UK &amp; Europe</p>
            <h1 className="mt-3 text-3xl font-black leading-[1.05] tracking-tight sm:mt-5 sm:text-5xl lg:text-6xl">
              High-performance cast LLDPE stretch film for UK distribution
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75 sm:mt-6">
              Crystal-clear, puncture-resistant hand and machine pallet wrap engineered for UK wholesalers, 3PL warehouses,
              and FMCG manufacturers. Delivered in 20 MT container loads on certified ISPM-15 pallets.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <Link href="/contact?intent=quote" className="btn-primary h-14 w-full whitespace-nowrap sm:w-auto">Request CIF UK Quote</Link>
              <Link href="/contact?intent=sample" className="btn-dark h-14 w-full whitespace-nowrap sm:w-auto">Request Free Sample Kit</Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 rounded-2xl border border-gold/30" aria-hidden="true" />
            <ImageSlot
              src="/images/machine-stretch.webp"
              alt="A pallet wrapper applying clear stretch film to stacked cartons"
              className="aspect-square rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section aria-label="Key facts" className="bg-charcoal border-t border-white/10">
        <dl className="container-x grid grid-cols-2 gap-px lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="py-8 pr-4 lg:px-6 first:lg:pl-0">
              <dt className="text-xs font-bold uppercase tracking-wideish text-white/60">{s.label}</dt>
              <dd className="mt-2 text-2xl font-black text-gold">{s.value}</dd>
              <dd className="mt-1 text-sm text-white/70">{s.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Core products */}
      <section className="py-14 lg:py-28" aria-labelledby="products-heading">
        <div className="container-x">
          <SectionHeading
            id="products-heading"
            title="Two grades. One standard of clarity and strength."
            intro="Choose hand film for manual wrapping or machine film for automatic wrappers. Both are 100% virgin cast LLDPE."
          />
          <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2">
            {products.map((p) => (
              <article key={p.title} className="flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-charcoal/10">
                <ImageSlot src={p.image} alt={p.alt} className="aspect-[16/10]" />
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-xl font-black tracking-tight sm:text-2xl">{p.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-charcoal/70">{p.text}</p>
                  <Link href={p.href} className="mt-6 inline-block w-fit border-b-2 border-gold pb-0.5 font-bold text-charcoal hover:text-gold-deep">
                    {p.linkLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why partner */}
      <section className="bg-white py-14 lg:py-28" aria-labelledby="why-heading">
        <div className="container-x">
          <SectionHeading id="why-heading" title="Why partner with SHAKTIV OVERSEAS?" />
          <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-3 md:gap-12">
            {reasons.map((r) => (
              <div key={r.title} className="border-t-2 border-gold pt-8">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C8962E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {r.icon}
                </svg>
                <h3 className="mt-6 text-xl font-black tracking-tight">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/70">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="bg-charcoal py-12 text-white sm:py-16">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:gap-8">
          <div>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Test it on your line before you commit.</h2>
            <p className="mt-3 max-w-xl text-white/70">
              Ask for a free sample kit, or get a CIF quote for a 20 MT container. We reply from our London office.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/contact?intent=sample" className="btn-dark h-14 w-full whitespace-nowrap sm:w-auto">Order Free Sample Kit</Link>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary h-14 w-full whitespace-nowrap sm:w-auto">
              WhatsApp {site.phoneUK}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
