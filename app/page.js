import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { Hero, Process } from '@/components/Showcase';
import { site } from '@/lib/site';

const films = [
  ['Hand film', 'hand-stretch.jpg', 'Quiet, smooth unwinding for manual pallet wrapping. Choose 400 or 500 mm rolls.', 'hand'],
  ['Machine film', 'machine-stretch.webp', 'High puncture resistance and over 210% stretch for automatic pallet wrappers.', 'machine'],
  ['Coloured film', 'coloured-stretch-film.jpg', 'Use different colours to identify pallet loads at a glance.', 'options'],
  ['Extended cores', 'extended-core.png', 'Longer cardboard cores give you a grip at each end of the roll.', 'options'],
];

const reasons = [
  ['Consistent thickness', 'We test film thickness and net weight before dispatch. Our virgin LLDPE film contains no calcium carbonate fillers.'],
  ['Custom roll sizes', 'Choose widths from 150 to 1000 mm. We can print your branding on the cores and cartons.'],
  ['Export packaging', 'We pack rolls in five-ply cartons and load them on heat-treated ISPM-15 pallets.'],
  ['Direct UK shipments', 'Combine hand and machine rolls in a single 18–20 MT container for Felixstowe or London Gateway.'],
  ['London sales support', 'Discuss your specifications, request a sample or get a CIF quote from our UK representative.'],
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="container-x block-space" id="products">
        <p className="eyebrow"><b>02</b> What we offer</p>
        <h2>Our products</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {films.map(([name, file, text, id], i) => (
            <Link key={name} href={'/products#' + id} className="film" data-reveal style={{'--delay': i * 100 + 'ms'}}>
              <img src={'/images/' + file} alt="" loading="lazy" />
              <h3>{name}</h3><span className="round">↗</span>
              <p>{text}</p>
            </Link>
          ))}
        </div>
        <Link className="line-link" href="/products">All films &amp; specifications ↗</Link>
      </section>
      <Process />
      <section className="container-x block-space" id="why">
        <p className="eyebrow"><b>03</b> Why Shaktiv</p>
        <div className="grid items-start gap-12 lg:grid-cols-[2fr_3fr]">
          <div className="lg:sticky lg:top-28">
            <h2>Why choose us</h2>
            <img src="/images/machine-rolls.jpg" alt="Finished stretch film rolls" loading="lazy" className="w-full rounded-sm"/>
            <Link className="line-link" href="/contact?intent=sample">Request a free sample kit ↗</Link>
          </div>
          <ol>
            {reasons.map(([title, text], i) => (
              <li key={title} className="reason" data-reveal>
                <b>0{i + 1}</b>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="panel block-space">
        <div className="container-x">
          <p className="eyebrow"><b>04</b> Quality assurance</p>
          <div className="grid gap-6 md:grid-cols-2 md:items-center">
            <h2>Tested before dispatch</h2>
            <div>
              <p>We test tensile strength, dart impact and elongation. Review the sample Certificate of Analysis to see what comes with each shipment.</p>
              <Link className="line-link" href="/quality">Quality &amp; COA download ↗</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="container-x block-space grid gap-6 lg:grid-cols-2" id="contact">
        <div className="panel rounded-3xl p-6 sm:p-12">
          <p className="eyebrow"><b>05</b> Contact</p>
          <h2>Let’s trade</h2>
          <p>Tell our London team the film grade, roll size and delivery port you need.</p>
          <a className="line-link break-all" href={'mailto:' + site.email}>{site.email} ↗</a>
          <p className="mt-6"><a href={site.whatsappUrl}>WhatsApp {site.phoneUK}</a></p>
          <Link className="btn-primary mt-10" href="/contact?intent=quote">Request CIF UK quote →</Link>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
