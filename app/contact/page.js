import ContactForm from '@/components/ContactForm';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact & Free Sample Kit | SHAKTIV OVERSEAS',
  description: 'Request a free UK sample kit, a 20 MT container CIF quote, or custom sizes.',
};

export default async function ContactPage({ searchParams }) {
  const params = await searchParams;
  const intent = params?.intent === 'quote' ? 'quote' : 'sample';

  return (
    <section className="container-x grid gap-8 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-28">
      <div>
        <p className="eyebrow">Contact</p>
        <h1 className="mt-3 text-3xl font-black tracking-tight sm:mt-4 sm:text-5xl">Talk to our UK sales team</h1>

        <div className="mt-8 space-y-6 sm:mt-12 sm:space-y-10">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wideish text-gold-deep">UK sales &amp; inquiries (London)</h2>
            <p className="mt-3 text-lg">
              Phone / WhatsApp:{' '}
              <a href={site.whatsappUrl} className="font-bold underline decoration-gold decoration-2 underline-offset-4">
                {site.phoneUK}
              </a>
            </p>
            <p className="mt-1 text-lg">
              Email: <a href={`mailto:${site.email}`} className="font-bold underline decoration-gold decoration-2 underline-offset-4">{site.email}</a>
            </p>
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wideish text-gold-deep">Export operations (India)</h2>
            <p className="mt-3 text-lg">SHAKTIV OVERSEAS, {site.indiaLocation}</p>
            <p className="mt-1 text-lg">
              Email: <a href={`mailto:${site.email}`} className="font-bold underline decoration-gold decoration-2 underline-offset-4">{site.email}</a>
            </p>
          </div>
        </div>
      </div>

      <ContactForm defaultIntent={intent} />
    </section>
  );
}
