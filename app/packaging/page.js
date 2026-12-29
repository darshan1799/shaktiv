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
        <div className="container-x py-10 sm:py-14 lg:py-12">
          <p className="eyebrow text-gold">Export packaging</p>
          <h1 className="mt-4 max-w-5xl text-3xl font-black leading-tight tracking-tight sm:mt-5 sm:text-5xl">
            UK warehouse-ready packaging, from our factory to your dock
          </h1>
          <p className="mt-5 max-w-4xl text-lg text-white/75 sm:mt-6">
            Every load is packed to survive a long sea journey and to be handled by forklift on arrival.
          </p>
        </div>
      </section>

      <section className="container-x pb-10 pt-6 sm:pt-8 lg:pb-14 lg:pt-8">
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          <ImageSlot src="/images/cartons.jpg" alt="Rolls packed in export cartons with end-caps" className="aspect-[4/3] rounded-xl md:aspect-[3/4]" />
          <ImageSlot src="/images/ispm-pallet.jpg" alt="Cartons stretch-wrapped on an ISPM-15 pallet" className="aspect-[4/3] rounded-xl md:aspect-[3/4]" />
          <ImageSlot src="/images/container-load.jpg" alt="Palletized stock loaded in a 40 foot container" className="aspect-[4/3] rounded-xl md:aspect-[3/4]" />
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Export packaging"
            title="How every load is built"
            intro="Each step protects your order from the factory floor to arrival at your UK dock."
          />
          <ol className="mt-8 grid gap-4 md:grid-cols-3 sm:mt-10">
            {points.map((p, index) => (
              <li
                key={p.title}
                className="group flex h-full flex-col rounded-xl border border-charcoal/10 bg-paper/60 p-6 transition duration-200 hover:-translate-y-1 hover:border-gold/60 hover:bg-white hover:shadow-lg"
              >
                <span aria-hidden="true" className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-sm font-black text-gold-deep transition-colors group-hover:bg-gold group-hover:text-charcoal">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-black tracking-tight">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/70">{p.text}</p>
                <span aria-hidden="true" className="mt-6 h-1 w-10 rounded-full bg-gold transition-all group-hover:w-full md:mt-auto" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-10 text-center lg:py-14">
        <h2 className="text-2xl font-black tracking-tight sm:text-3xl">Planning a container for Felixstowe or London Gateway?</h2>
        <p className="mx-auto mt-4 max-w-xl text-charcoal/70">Tell us your roll sizes and quantities, and we will return a CIF UK quote.</p>
        <Link href="/contact?intent=quote" className="btn-primary mt-6">Get CIF UK quote</Link>
      </section>
    </>
  );
}
