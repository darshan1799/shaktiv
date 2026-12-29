'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

const intents = [
  { value: 'sample', label: 'Request free UK sample kit' },
  { value: 'quote', label: 'Get 20 MT container CIF quote' },
  { value: 'custom', label: 'Inquire about custom sizes' },
];

const field = 'mt-2 w-full rounded-md border border-charcoal/20 bg-white px-4 py-3 text-charcoal outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30';

export default function ContactForm({ defaultIntent = 'sample' }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    intent: defaultIntent,
    message: '',
  });

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const label = intents.find((i) => i.value === form.intent)?.label ?? '';
    const subject = `${label} | ${form.company}`;
    const body = [
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `UK phone: ${form.phone}`,
      `Request: ${label}`,
      '',
      form.message,
    ].join('\n');
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} className="rounded-xl bg-white p-5 ring-1 ring-charcoal/10 sm:p-8 lg:p-10" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
        <label className="block text-sm font-bold">
          Full name
          <input required name="name" value={form.name} onChange={update} className={field} autoComplete="name" />
        </label>
        <label className="block text-sm font-bold">
          Company name
          <input required name="company" value={form.company} onChange={update} className={field} autoComplete="organization" />
        </label>
        <label className="block text-sm font-bold">
          Work email
          <input required type="email" name="email" value={form.email} onChange={update} className={field} autoComplete="email" />
        </label>
        <label className="block text-sm font-bold">
          UK phone number
          <input required type="tel" name="phone" value={form.phone} onChange={update} className={field} autoComplete="tel" />
        </label>
      </div>

      <label className="mt-5 block text-sm font-bold sm:mt-6">
        I want to&hellip;
        <select name="intent" value={form.intent} onChange={update} className={field}>
          {intents.map((i) => (
            <option key={i.value} value={i.value}>{i.label}</option>
          ))}
        </select>
      </label>

      <label className="mt-5 block text-sm font-bold sm:mt-6">
        Message / specs
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={update}
          placeholder="Roll widths, microns, core size, quantity, port of delivery"
          className={field}
        />
      </label>

      <button type="submit" className="btn-primary mt-6 w-full sm:mt-8">Send inquiry</button>
      <p className="mt-4 text-center text-sm text-charcoal/60">
        This opens your email app with the details filled in. For faster replies, use WhatsApp on {site.phoneUK}.
      </p>
    </form>
  );
}
