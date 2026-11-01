'use client';

import React, { useState, useRef, useEffect, ChangeEvent, FormEvent } from 'react';
import { FaPaperPlane, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import Available from '@/components/Available';
import Accordion from '@/components/Accodian';
import { FAQ_ITEMS, SOCIALS, CONTACT } from '@/mock/contact';

import type { FormData, FaqItem } from '@/types';

const ContactPageClient: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleToggle = (index: number) =>
    setOpenIndex((prev) => (prev === index ? null : index));

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setError(null);

    try {
      const WEB3FORMS_KEY =
        process.env.NEXT_PUBLIC_WEB3FORMS_KEY ??
        '3c210d8f-e94f-44dd-8cac-7cf4acfe4d59';

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: formData.name,
          reply_to: formData.email,
          message: formData.message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data?.message || 'Failed to dispatch message');
      }

      setIsSent(true);
      setFormData({ name: '', email: '', message: '' });

      timeoutRef.current = setTimeout(() => setIsSent(false), 5000);
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to transmit message. Please try directly via email.'
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-32 sm:px-10 lg:px-16">
        {/* ==================== SPLIT EDITORIAL LAYOUT ==================== */}
        <div className="mb-28 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left Column: Direct Inquiries & Contact Channels */}
          <motion.div
            className="lg:col-span-6 space-y-8"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div>
              <div className="mb-4">
                <Available />
              </div>

              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.1] text-[#F4F5F8]">
                LET&apos;S ENGINEER SOMETHING{' '}
                <span className="text-gradient">
                  MEMORABLE
                  <span className="text-[#D4FF24]">.</span>
                </span>
              </h1>

              <p className="mt-4 font-sans text-base sm:text-lg text-[#8A8F9E] leading-relaxed max-w-lg">
                Have a new project, an architectural challenge, or a technical inquiry? My inbox and communication channels are open.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 pt-2">
              <div className="rounded-2xl border border-white/10 bg-[#080B14] p-4">
                <span className="block font-mono text-[10px] font-bold tracking-widest text-[#D4FF24] uppercase">
                  {"//"} DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-1 inline-flex items-center gap-2 font-display text-base sm:text-lg font-bold text-[#F4F5F8] transition-colors hover:text-[#D4FF24]"
                >
                  <FaEnvelope className="text-xs text-[#1558C9]" />
                  <span>{CONTACT.email}</span>
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080B14] p-4">
                <span className="block font-mono text-[10px] font-bold tracking-widest text-[#D4FF24] uppercase">
                  {"//"} MOBILE / WHATSAPP
                </span>
                <a
                  href={CONTACT.phoneHref}
                  className="mt-1 inline-flex items-center gap-2 font-display text-base sm:text-lg font-bold text-[#F4F5F8] transition-colors hover:text-[#D4FF24]"
                >
                  <FaPhoneAlt className="text-xs text-[#1558C9]" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080B14] p-4">
                <span className="block font-mono text-[10px] font-bold tracking-widest text-[#D4FF24] uppercase">
                  {"//"} GEOGRAPHIC LOCATION
                </span>
                <div className="mt-1 flex items-center gap-2 font-display text-base sm:text-lg font-bold text-[#F4F5F8]">
                  <FaMapMarkerAlt className="text-xs text-[#1558C9]" />
                  <span>Karachi, Pakistan (UTC+5)</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-3">
                <span className="mb-3 block font-mono text-[10px] font-bold uppercase tracking-widest text-[#8A8F9E]">
                  {"//"} VERIFIED NETWORKS
                </span>
                <div className="flex flex-wrap gap-2">
                  {SOCIALS.map(({ url, label, Icon }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#080B14] text-[#8A8F9E] transition-all duration-200 hover:border-[#1558C9] hover:bg-[#1558C9]/20 hover:text-[#D4FF24] hover:scale-105"
                    >
                      <Icon className="text-base" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Web3Forms Contact Form */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080B14]/90 p-6 sm:p-9 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(21,88,201,0.15)]">
              {/* Corner crosshairs */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -left-1 h-3 w-3 border-t-2 border-l-2 border-[#D4FF24]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-1 -right-1 h-3 w-3 border-t-2 border-r-2 border-[#1558C9]"
              />

              {/* Success Overlay */}
              <AnimatePresence>
                {isSent && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080B14]/95 p-8 text-center backdrop-blur-md"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4FF24] bg-[#D4FF24]/10 text-2xl text-[#D4FF24] shadow-[0_0_20px_rgba(212,255,36,0.3)]">
                      <FaPaperPlane aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#F4F5F8]">
                      TRANSMISSION SUCCESSFUL
                    </h3>
                    <p className="mt-2 font-mono text-xs text-[#D4FF24]">
                      Your inquiry has been received. I will reply shortly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-white/10 pb-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#D4FF24]">
                    {"//"} DISPATCH MESSAGE
                  </span>
                  <h2 className="mt-1 font-display text-lg sm:text-xl font-bold text-[#F4F5F8]">
                    Send a Direct Note
                  </h2>
                </div>

                {/* Name Field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-[#8A8F9E]"
                  >
                    01. YOUR NAME {"//"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 font-sans text-base text-[#F4F5F8] outline-none transition-all placeholder:text-white/20 focus:border-[#D4FF24] focus:bg-white/[0.04]"
                    placeholder="Jane Doe"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-[#8A8F9E]"
                  >
                    02. YOUR EMAIL {"//"}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 font-sans text-base text-[#F4F5F8] outline-none transition-all placeholder:text-white/20 focus:border-[#D4FF24] focus:bg-white/[0.04]"
                    placeholder="jane@company.com"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-[#8A8F9E]"
                  >
                    03. PROJECT SCOPE &amp; DETAILS {"//"}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 font-sans text-base text-[#F4F5F8] outline-none transition-all placeholder:text-white/20 focus:border-[#D4FF24] focus:bg-white/[0.04]"
                    placeholder="Briefly describe your requirements or ideas..."
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 font-mono text-[11px] text-red-400"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSending || isSent}
                  className="group flex w-full items-center justify-center gap-3 rounded-xl border border-[#D4FF24] bg-[#D4FF24] px-6 py-3.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#030407] transition-all duration-200 hover:bg-white hover:border-white hover:shadow-[0_0_20px_rgba(212,255,36,0.3)] disabled:opacity-50 cursor-pointer"
                >
                  <span>{isSending ? 'DISPATCHING...' : 'TRANSMIT MESSAGE'}</span>
                  <FaPaperPlane
                    aria-hidden="true"
                    className="text-[11px] transition-transform duration-200 group-hover:translate-x-1"
                  />
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* ==================== FREQUENTLY ASKED QUESTIONS ==================== */}
        <motion.div
          className="mx-auto max-w-4xl border-t border-white/10 pt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-8 text-center">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#D4FF24]">
              {"//"} KNOWLEDGE BASE
            </span>
            <h2 className="mt-1 font-display text-xl sm:text-2xl md:text-3xl font-extrabold text-[#F4F5F8]">
              FREQUENTLY ASKED QUESTIONS
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item: FaqItem, index: number) => (
              <Accordion
                key={item.question}
                title={item.question}
                description={item.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default ContactPageClient;