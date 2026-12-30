import { FormEvent, useState } from 'react';
import { ChevronDown, CheckCircle2, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import { ALL_COLLECTIONS, BRAND, FAQ_ITEMS } from '../data/catalog';
import { Reveal } from './Reveal';

export function FaqAndContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [blindType, setBlindType] = useState(ALL_COLLECTIONS[0].name);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (!cleanedName) {
      setError('Please enter your name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappInquiryUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    [
      'Hello SSG BlindKraft, I would like to schedule a consultation / site measurement:',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      city.trim() ? `City: ${city.trim()}` : '',
      `Collection Interest: ${blindType}`,
      notes.trim() ? `Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  )}`;

  return (
    <>
      <section id="faq" className="bg-white border-b border-[#E5E4E0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-4 space-y-3">
              <p className="text-xs sm:text-[13px] font-medium text-[#D9680E]">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl sm:text-[38px] font-semibold text-[#1F2124] leading-[1.12] text-balance">
                Everything to know about our blinds.
              </h2>
              <p className="text-sm leading-relaxed text-[#55575A] pt-1">
                Need fabric advice for a specific window? Reach our team directly on{' '}
                <a
                  href={BRAND.phoneHref}
                  className="text-[#1F2124] font-medium underline underline-offset-4 decoration-[#EF7B1B] tabular-nums"
                >
                  {BRAND.phoneDisplay}
                </a>
                .
              </p>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-8 divide-y divide-[#E5E4E0] border-t border-b border-[#E5E4E0]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left hover:text-[#D9680E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B] rounded-sm"
                    >
                      <span className="text-base font-semibold text-[#1F2124]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#EF7B1B] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-[1.68] text-[#55575A]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </Reveal>
          </div>
        </div>
      </section>

      <section id="consultation" className="bg-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-[13px] font-medium text-[#D9680E]">
                  Connect With Us
                </p>
                <h2 className="font-display text-3xl sm:text-[42px] font-semibold text-[#1F2124] leading-[1.1] text-balance">
                  Schedule a site visit or request fabric catalogs.
                </h2>
                <p className="text-[15px] leading-[1.68] text-[#55575A]">
                  Share your city and window requirements below. Our specialists will arrange a
                  catalog consultation and exact measurement visit.
                </p>
              </div>

              <div className="pt-2 space-y-3.5 text-sm">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-3 text-[#1F2124] hover:text-[#D9680E] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#EF7B1B] shrink-0" />
                  <span className="tabular-nums font-medium">
                    {BRAND.phoneDisplay} (Call &amp; WhatsApp)
                  </span>
                </a>
                <a
                  href={BRAND.emailHref}
                  className="flex items-center gap-3 text-[#1F2124] hover:text-[#D9680E] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#EF7B1B] shrink-0" />
                  <span className="font-medium">{BRAND.email}</span>
                </a>
                <a
                  href={BRAND.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-[#1F2124] hover:text-[#D9680E] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#EF7B1B] shrink-0 mt-0.5" />
                  <span className="leading-snug">
                    <span className="font-medium">Gujarat Office</span> — {BRAND.ahmedabadAddress}
                    <span className="block text-xs font-semibold text-[#EF7B1B] underline underline-offset-4 mt-1">
                      Open in Google Maps
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>

            <Reveal
              delayMs={90}
              className="lg:col-span-7 bg-[#F6F6F4] border border-[#E5E4E0] p-6 sm:p-8 rounded-sm"
            >
              {submitted ? (
                <div className="py-8 space-y-5">
                  <CheckCircle2 className="w-9 h-9 text-[#EF7B1B]" strokeWidth={1.75} />
                  <div className="space-y-2">
                    <h3 className="font-display text-3xl font-semibold text-[#1F2124]">
                      Thank you, {name.trim()}.
                    </h3>
                    <p className="text-sm leading-relaxed text-[#55575A] max-w-md">
                      Your enquiry for <strong>{blindType}</strong> is ready. Send it directly to
                      our WhatsApp desk for the fastest callback and catalog scheduling.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={whatsappInquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#EF7B1B] text-white hover:bg-[#D9680E] rounded-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Request on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                        setCity('');
                        setNotes('');
                      }}
                      className="px-4 py-3 text-sm font-medium border border-[#1F2124] text-[#1F2124] hover:bg-white rounded-sm transition-colors whitespace-nowrap"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h3 className="font-display text-2xl sm:text-[28px] font-semibold text-[#1F2124]">
                    Book Consultation &amp; Measurement
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-xs font-semibold text-[#1F2124] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        required
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Your name"
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#D6D5D0] text-[#1F2124] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-xs font-semibold text-[#1F2124] mb-1.5"
                      >
                        Mobile / WhatsApp Number *
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#D6D5D0] text-[#1F2124] rounded-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="lead-city"
                        className="block text-xs font-semibold text-[#1F2124] mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="lead-city"
                        type="text"
                        value={city}
                        onChange={(event) => setCity(event.target.value)}
                        placeholder="e.g. Ahmedabad, Noida, Surat"
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#D6D5D0] text-[#1F2124] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="lead-product"
                        className="block text-xs font-semibold text-[#1F2124] mb-1.5"
                      >
                        Blind Collection
                      </label>
                      <select
                        id="lead-product"
                        value={blindType}
                        onChange={(event) => setBlindType(event.target.value)}
                        className="w-full h-11 px-3.5 text-sm bg-white border border-[#D6D5D0] text-[#1F2124] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                      >
                        {ALL_COLLECTIONS.map((item) => (
                          <option key={item.id} value={item.name}>
                            {item.name}
                          </option>
                        ))}
                        <option value="Multiple Collections">Multiple Collections</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="lead-notes"
                      className="block text-xs font-semibold text-[#1F2124] mb-1.5"
                    >
                      Window Count or Notes
                    </label>
                    <textarea
                      id="lead-notes"
                      rows={3}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="Approximate number of windows, room types, or preferred visit time"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#D6D5D0] text-[#1F2124] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF7B1B]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#8B2C24]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      className="px-6 py-3 text-sm font-semibold bg-[#EF7B1B] text-white hover:bg-[#D9680E] rounded-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap"
                    >
                      Submit Enquiry
                    </button>
                    <a
                      href={BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2124] hover:text-[#D9680E] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#EF7B1B]" />
                      <span>Or chat on WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
