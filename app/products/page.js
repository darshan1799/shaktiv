import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';
import Link from 'next/link';

export const metadata = {
  title: 'Products & Specifications | SHAKTIV OVERSEAS',
  description: 'Hand grade and machine grade cast LLDPE stretch film specifications: widths, microns, cores and stretch.',
};

const rows = [
  ['Material grade', '100% virgin cast LLDPE (0% filler)', '100% virgin cast LLDPE (0% filler)'],
  ['Standard width', '400 mm (16") / 500 mm (20")', '500 mm (20") — custom up to 1000 mm'],
  ['Thickness range', '15, 17, 20, 23 microns', '17, 20, 23, 30 microns'],
  ['Core inner diameter (ID)', '50 mm (2 inch)', '76 mm (3 inch)'],
  ['Stretch ability', '180% – 210%', '210% – 250%+ power pre-stretch'],
  ['Transparency', '99.2% (barcode scanner friendly)', '99.2% (barcode scanner friendly)'],
  ['Cling type', 'One-sided cling (inside)', 'One-sided cling (inside)'],
];

const grades = [
  {
    id: 'hand',
    title: 'Hand grade stretch film',
    image: '/images/hand-stretch.jpg',
    alt: 'Rows of clear hand stretch film rolls with cardboard cores',
    text: 'Low-noise, smooth unwind with one-sided cling for fast manual pallet wrapping and small-to-medium warehouse operations.',
  },
  {
    id: 'machine',
    title: 'Machine grade stretch film',
    image: '/images/machine-stretch.webp',
    alt: 'A pallet wrapper applying clear stretch film to stacked cartons',
    text: 'High-yield pre-stretch film for semi-automatic and automatic pallet wrappers, with high puncture resistance.',
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-charcoal text-white">
        <ImageSlot src="/images/machine-rolls.jpg" alt="Clear stretch film rolls on a warehouse floor" className="absolute inset-0 -z-20 opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#10291c]/60 to-[#10291c]" />
        <div className="container-x py-16 sm:py-20 lg:py-32">
          <p className="eyebrow text-gold">Products &amp; specifications</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:mt-5 sm:text-5xl">
            Stretch film built to your roll size, micron and load
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75 sm:mt-6">
            From mini bundling rolls to jumbo machine rolls, every grade is made from 100% virgin cast LLDPE.
          </p>
        </div>
      </section>

      <section className="container-x py-14 lg:py-24">
        <SectionHeading
          title="Technical specification"
          intro="The table below lists standard sizes. Custom widths and micron combinations are available on request for container orders."
        />

        <p className="mb-2 text-sm text-charcoal/60 md:hidden">Swipe horizontally to see all specifications.</p>
        <div
          role="region"
          aria-label="Scrollable product specifications"
          tabIndex={0}
          className="mt-8 overflow-x-auto rounded-xl bg-white ring-1 ring-charcoal/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:mt-12"
        >
          <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
            <caption className="sr-only">Hand grade and machine grade stretch film specifications</caption>
            <thead>
              <tr className="bg-charcoal text-white">
                <th scope="col" className="px-4 py-3 font-bold sm:px-6 sm:py-4">Specification</th>
                <th scope="col" className="px-4 py-3 font-bold sm:px-6 sm:py-4">Hand grade stretch film</th>
                <th scope="col" className="px-4 py-3 font-bold sm:px-6 sm:py-4">Machine grade stretch film</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, hand, machine], i) => (
                <tr key={label} className={i % 2 === 0 ? 'bg-white' : 'bg-paper'}>
                  <th scope="row" className="border-t border-charcoal/10 px-4 py-3 font-bold sm:px-6 sm:py-4">{label}</th>
                  <td className="border-t border-charcoal/10 px-4 py-3 text-charcoal/80 sm:px-6 sm:py-4">{hand}</td>
                  <td className="border-t border-charcoal/10 px-4 py-3 text-charcoal/80 sm:px-6 sm:py-4">{machine}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-24">
        <div className="container-x grid gap-8 lg:gap-12">
          {grades.map((g, i) => (
            <div
              key={g.id}
              id={g.id}
              className={`scroll-mt-28 grid items-center gap-8 lg:grid-cols-2 lg:gap-10 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <ImageSlot src={g.image} alt={g.alt} className="aspect-[4/3] rounded-xl" />
              <div>
                <h2 className="text-3xl font-black tracking-tight">{g.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-charcoal/70">{g.text}</p>
                <Link href="/contact?intent=sample" className="btn-outline mt-6 sm:mt-8">Order a free sample kit</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="options" className="container-x py-14 lg:py-24" aria-labelledby="other-films">
        <SectionHeading id="other-films" title="More film options" />
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            ['Coloured stretch film', 'coloured-stretch-film.jpg', 'Red, black, yellow and blue stretch film rolls'],
            ['Extended core stretch film', 'extended-core.png', 'Clear film rolls with extended cardboard cores'],
            ['Cling film', 'cling-film.jpg', 'Cling film being stretched over a plate of vegetables'],
          ].map(([title, file, alt]) => (
            <figure key={file} className="overflow-hidden rounded-xl bg-white ring-1 ring-charcoal/10">
              <img src={`/images/${file}`} alt={alt} loading="lazy" className="aspect-[3/2] w-full bg-white object-contain" />
              <figcaption className="p-5 text-lg font-bold">{title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
