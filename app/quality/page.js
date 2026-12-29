import ImageSlot from '@/components/ImageSlot';
import SectionHeading from '@/components/SectionHeading';

export const metadata = {
  title: 'Quality & COA | SHAKTIV OVERSEAS',
  description: 'Lab-certified quality assurance for cast LLDPE stretch film. Download a sample Certificate of Analysis.',
};

const tests = [
  'Tensile strength',
  'Dart impact',
  'Elongation',
];

export default function QualityPage() {
  return (
    <>
      <section className="bg-charcoal text-white">
        <div className="container-x grid items-center gap-8 py-16 sm:gap-12 sm:py-20 lg:grid-cols-2 lg:py-32">
          <div>
            <p className="eyebrow text-gold">Quality &amp; COA</p>
            <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight sm:mt-5 sm:text-5xl">
              Lab-certified quality assurance (ASTM standards)
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/75 sm:mt-6">
              Every batch exported by SHAKTIV OVERSEAS is tested before dispatch, so the film you receive in London matches
              the film we tested in India.
            </p>
          </div>
          <ImageSlot src="/images/lab-barcode.jpg" alt="Laboratory testing of stretch film with a barcode scanned through the film" className="aspect-[4/3] rounded-xl" />
        </div>
      </section>

      <section className="container-x grid gap-8 py-14 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:py-28">
        <div>
          <SectionHeading
            title="Tested before every dispatch"
            intro="Each batch is checked for tensile strength, dart impact and elongation before it leaves our factory. We supply 100% virgin LLDPE, which is 100% recyclable (Code #4)."
          />
          <p className="mt-6 leading-relaxed text-charcoal/70">
            For bulk contracts we can also supply 30% GRS-certified PCR grades. Ask for the PCR specification when you request a quote.
          </p>
          <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-3">
            {tests.map((t) => (
              <li key={t} className="rounded-lg border-l-4 border-gold bg-white p-5 font-bold shadow-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <aside className="self-start rounded-xl bg-white p-6 ring-1 ring-charcoal/10 sm:p-8 lg:p-10">
          <p className="eyebrow">Sample report</p>
          <h2 className="mt-3 text-2xl font-black tracking-tight">Certificate of Analysis (COA)</h2>
          <p className="mt-3 text-charcoal/70">
            Review a sample COA before you order. It shows the test format our buyers receive with each container.
          </p>
          <a
            href="/downloads/Shaktiv-Overseas-COA.pdf"
            download
            className="btn-primary mt-6 w-full sm:mt-8"
          >
            Download official sample COA report (PDF)
          </a>
        </aside>
      </section>
    </>
  );
}
