import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Twitter,
  Dribbble,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SectionBadge from '../components/SectionBadge';
import ContactForm from '../components/ContactForm';
import FAQAccordion from '../components/FAQAccordion';
import faqs from '../data/faqs';
import Watermark from '../components/Watermark';
import { WhatsAppIcon } from '../components/icons';
import {
  contactEmail,
  emailHref,
  phoneNumbers,
  primaryWhatsAppUrl,
} from '../data/contact';

const phoneDisplay = phoneNumbers.map((phone) => phone.display).join(' / ');

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: contactEmail,
    hint: 'We reply within 24 hours',
    href: emailHref,
    external: false,
    tile: 'bg-gradient-to-br from-brand-sea to-brand-midblue',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: phoneDisplay,
    hint: 'Tap to call 0249363980 or 0593306215',
    href: phoneNumbers[0].tel,
    external: false,
    tile: 'bg-gradient-to-br from-brand-midblue to-brand-blue',
  },
  {
    icon: WhatsAppIcon,
    label: 'WhatsApp',
    value: phoneDisplay,
    hint: 'Chat with us on WhatsApp',
    href: primaryWhatsAppUrl,
    external: true,
    tile: 'bg-gradient-to-br from-brand-blue to-brand-blue-dark',
  },
];

const socials = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Dribbble, href: '#', label: 'Dribbble' },
  { icon: WhatsAppIcon, href: primaryWhatsAppUrl, label: 'WhatsApp', external: true },
];

export default function Contact() {
  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-16 md:pb-20 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark relative overflow-hidden">
        <Watermark className="hidden md:block absolute top-24 right-8 lg:right-10 w-[240px] lg:w-[300px] opacity-20 select-none mix-blend-screen" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionBadge label="Contact" variant="on-dark" className="mb-5" />
            <h1 className="font-[Sora] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Get in Touch
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              Have a project in mind? We would love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pt-12 md:pt-16 pb-16 md:pb-20 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.map((info, i) => (
              <motion.a
                key={info.label}
                href={info.href}
                {...(info.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="card-service group flex flex-col p-7 rounded-2xl"
              >
                <div className="flex items-start justify-between mb-7">
                  <span
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-[0_8px_20px_rgba(13,74,138,0.18)] ${info.tile}`}
                  >
                    <info.icon className="w-6 h-6" />
                  </span>
                  <span className="w-9 h-9 rounded-full bg-brand-bg border border-brand-border flex items-center justify-center text-brand-blue group-hover:bg-brand-yellow group-hover:border-brand-yellow group-hover:text-brand-blue-dark transition-colors duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-blue/70 mb-2">
                  {info.label}
                </span>
                <span className="font-[Sora] font-bold text-brand-blue-dark text-lg md:text-xl leading-snug break-words group-hover:text-brand-blue transition-colors duration-300">
                  {info.value}
                </span>
                <span className="text-gray-400 text-sm mt-2">{info.hint}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Social */}
      <section className="py-16 md:py-24 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading
                badge="Message Us"
                title="Send a Message"
                subtitle="Fill out the form below and we will get back to you within 24 hours."
                center={false}
              />
              <ContactForm />
            </div>
            <div>
              <SectionHeading
                badge="Connect"
                title="Follow Us"
                subtitle="Stay connected and see our latest work on social media."
                center={false}
              />
              <div className="flex flex-wrap gap-3 mt-8">
                {socials.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    {...(social.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-12 h-12 rounded-2xl bg-white border border-brand-border text-brand-blue-dark flex items-center justify-center shadow-brand-card hover:bg-brand-blue hover:border-brand-blue hover:text-white transition-colors duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>

              <div className="mt-12 p-8 rounded-2xl text-white card-glass" style={{ background: 'linear-gradient(135deg, #0D4A8A, #1245A8)' }}>
                <h3 className="font-[Sora] font-bold text-lg mb-3">Office Hours</h3>
                <div className="space-y-2 text-white/70 text-sm">
                  <p>Monday to Friday: 9:00 AM to 6:00 PM</p>
                  <p>Saturday: 10:00 AM to 2:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Quick answers to common questions."
          />
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-[Sora] text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Build Something Great?
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
              Whether you have a fully defined brief or just a spark of an idea, we are here to help.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
