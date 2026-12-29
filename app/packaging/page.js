import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';
import Link from 'next/link';

export const metadata = {
  title: 'Export Packaging & Container Loading | SHAKTIV OVERSEAS',
  description: 'Five-ply export cartons, ISPM-15 pallets and mixed 40 ft high cube container loads for the UK.',
};

const points = [
  {
    title: 'Heavy-duty cartons',
    text: '5-ply export cartons with plastic roll end-caps to prevent edge damage during transit.',
  },
  {
    title: 'ISPM-15 certified pallets',
    text: 'Stacked on heat-treated UK Standard (1200 × 1000 mm) or Euro (1200 × 800 mm) pallets, maximum height 1.80 m, with container desiccant bags.',
  },
  {
    title: 'Mixed container loads',
    text: 'Combine hand rolls, machine rolls and custom sizes in a single 40 ft high cube container (18–20 MT).',
  },
];

export default function PackagingPage() {
  return (
    <>
      <section className="bg-charcoal text-white">
        <div className="container-x py-16 sm:py-20 lg:py-32">
          <p className="eyebrow text-gold">Export packaging</p>
          <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:mt-5 sm:text-5xl">
            UK warehouse-ready packaging, from our factory to your dock
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75 sm:mt-6">
            Every load is packed to survive a long sea journey and to be handled by forklift on arrival.
          </p>
        </div>
      </section>

      <section className="container-x py-14 lg:py-24">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          <ImageSlot src="/images/cartons.jpg" alt="Rolls packed in export cartons with end-caps" className="aspect-[4/3] rounded-xl md:aspect-[3/4]" />
          <ImageSlot src="/images/ispm-pallet.jpg" alt="Cartons stretch-wrapped on an ISPM-15 pallet" className="aspect-[4/3] rounded-xl md:aspect-[3/4]" />
          <ImageSlot src="/images/container-load.jpg" alt="Palletized stock loaded in a 40 foot container" className="aspect-[4/3] rounded-xl md:aspect-[3/4]" />
        </div>
      </section>

      <section className="bg-white py-14 lg:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <SectionHeading title="How every load is built" />
          <ol className="divide-y divide-charcoal/10 border-y border-charcoal/10">
            {points.map((p) => (
              <li key={p.title} className="grid gap-2 py-8 sm:grid-cols-[200px_1fr] sm:gap-8">
                <h3 className="text-xl font-black tracking-tight">{p.title}</h3>
                <p className="leading-relaxed text-charcoal/70">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-14 text-center lg:py-20">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Planning a container for Felixstowe or London Gateway?</h2>
        <p className="mx-auto mt-4 max-w-xl text-charcoal/70">Tell us your roll sizes and quantities, and we will return a CIF UK quote.</p>
        <Link href="/contact?intent=quote" className="btn-primary mt-6 sm:mt-8">Get CIF UK quote</Link>
      </section>
    </>
  );
}
