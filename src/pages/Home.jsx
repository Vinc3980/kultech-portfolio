import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import SectionBadge from '../components/SectionBadge';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';
import TechStack from '../components/TechStack';
import projects from '../data/projects';
import testimonials from '../data/testimonials';
import Watermark from '../components/Watermark';
import {
  ContactMailIcon,
  ContactPhoneIcon,
  WhatsAppIcon,
} from '../components/icons';
import {
  contactEmail,
  emailHref,
  phoneNumbers,
  primaryWhatsAppUrl,
} from '../data/contact';
import IconWrapper from '../components/icons/IconWrapper';
import designServicesImg from '../assets/services/design-services.jpg';
import webDigitalImg from '../assets/services/web-digital.jpg';
import itSetupImg from '../assets/services/it-setup.jpg';
import customDevImg from '../assets/services/custom-development.jpg';
import academicServicesImg from '../assets/services/academic-services.jpg';
import aiMlImg from '../assets/services/ai-machine-learning.jpg';

const features = [
  {
    image: designServicesImg,
    imageAlt: 'Color swatches and a tablet with logo sketches on a designer desk',
    title: 'Design Services',
    desc: 'Graphic design, logo creation, and brand identity that makes your business memorable.',
    anchor: 'design',
  },
  {
    image: webDigitalImg,
    imageAlt: 'Desktop monitor, tablet, and phone showing modern website designs',
    title: 'Web & Digital',
    desc: 'Website design, e-commerce platforms, and management systems built for growth.',
    anchor: 'web',
  },
  {
    image: itSetupImg,
    imageAlt: 'Complete desktop workstation with monitor, keyboard, and computer tower',
    title: 'IT & Software Setup',
    desc: 'Microsoft Suite, Windows installation, and infrastructure setup for your team.',
    anchor: 'it',
  },
  {
    image: customDevImg,
    imageAlt: 'Laptop displaying application code on a bright desk',
    title: 'Custom Development',
    desc: 'APIs, custom software, and tailored solutions for individuals and organizations.',
    anchor: 'development',
  },
  {
    image: academicServicesImg,
    imageAlt: 'Two university students taking notes beside a laptop and open textbooks',
    title: 'Academic Services',
    desc: 'Project topics, final year documentation, presentations, and questionnaire design.',
    anchor: 'academic',
  },
  {
    image: aiMlImg,
    imageAlt: 'Layered glass panels visualising a neural network with a data path',
    title: 'AI & Machine Learning',
    desc: 'Practical AI solutions with TensorFlow, PyTorch, and edge-ready deployment.',
    anchor: 'ai',
  },
];

const services = [
  {
    group: 'Design Services',
    image: designServicesImg,
    imageAlt: 'Color swatches and a tablet with logo sketches on a designer desk',
    items: ['Graphic Design', 'Logo Design', 'Brand Identity', 'Visual Systems'],
  },
  {
    group: 'IT & Software Setup',
    image: itSetupImg,
    imageAlt: 'Complete desktop workstation with monitor, keyboard, and computer tower',
    items: ['Windows Installation', 'Microsoft Suite Setup', 'System Configuration', 'Tech Onboarding'],
  },
  {
    group: 'Web & Digital Solutions',
    image: webDigitalImg,
    imageAlt: 'Desktop monitor, tablet, and phone showing modern website designs',
    items: ['Website Design & Development', 'E-Commerce Platforms', 'Management Systems', 'Information Systems'],
  },
  {
    group: 'Custom Development',
    image: customDevImg,
    imageAlt: 'Laptop displaying application code on a bright desk',
    items: ['Custom API Development', 'API Integration', 'Custom Software', 'Business Applications'],
  },
  {
    group: 'Academic Services',
    image: academicServicesImg,
    imageAlt: 'Two university students taking notes beside a laptop and open textbooks',
    items: ['Final Year Project & Documentation', 'PowerPoint Presentation', 'Project Topics & Proposal Development', 'Questionnaire Design & Assignments'],
  },
  {
    group: 'AI & Machine Learning',
    image: aiMlImg,
    imageAlt: 'Layered glass panels visualising a neural network with a data path',
    items: ['AI & Machine Learning', 'Working with Edge AI', 'TensorFlow', 'PyTorch'],
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark hero-wave">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-brand-yellow rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-yellow-light rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-[Sora] text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                We Build{' '}
                <span className="text-brand-yellow">Digital</span>{' '}
                Experiences
              </h1>
              <p className="text-white/60 text-lg max-w-lg mb-8 leading-relaxed">
                A fresh digital agency combining design, development, IT, academic, and AI services under one roof. Ready to bring your vision to life.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button to="/portfolio" variant="secondary" size="lg">
                  View Portfolio <ArrowRight className="w-4 h-4 ml-2 inline" />
                </Button>
                <Button to="/contact" variant="outline-on-dark">
                  Contact Us
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:flex justify-center"
            >
              <div className="relative">
                <Watermark
                  alt="KULTECH"
                  className="w-[420px] h-auto opacity-25 select-none mix-blend-screen"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-brand-yellow/30 rounded-full animate-pulse" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features: Clickable to About */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="What We Do"
            title="Everything Your Business Needs"
            subtitle="From design and deployment to academic support and applied AI, we handle the full spectrum of digital and IT services."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link
                  to={`/about#${f.anchor}`}
                  className="block card-feature has-media h-full group"
                >
                  <div className="feature-media">
                    <img src={f.image} alt={f.imageAlt} loading="lazy" />
                    <span className="feature-number">0{i + 1}</span>
                  </div>
                  <div className="feature-body">
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                    <span className="inline-flex items-center gap-1 text-brand-blue text-sm font-semibold mt-4">
                      Learn more <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionBadge label="About Us" className="mb-5" />
              <h2 className="font-[Sora] text-3xl md:text-4xl font-bold text-brand-blue-dark mb-6">
                Fresh Perspective, Modern Solutions
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                KULTECH is a newly launched digital agency built on the belief that technology and creativity work best together. We offer end-to-end services, from graphic design and logo creation to custom software development, IT setup, academic project support, and applied AI.
              </p>
              <p className="text-gray-500 leading-relaxed mb-8">
                Whether you need a website, an e-commerce platform, Windows installation, a custom API, or a machine learning solution, we deliver modern, reliable solutions tailored to your goals.
              </p>
              <Button to="/about" variant="secondary">
                Learn More <ArrowRight className="w-4 h-4 ml-2 inline" />
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://picsum.photos/seed/kultech-about/800/600"
                alt="KULTECH team"
                className="rounded-2xl shadow-brand-card-hover w-full"
              />
              <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl shadow-lg text-white" style={{ background: 'linear-gradient(135deg, #2575D5, #1245A8)' }}>
                <div className="font-[Sora] text-3xl font-bold">100%</div>
                <div className="text-sm text-white/80">Client-Focused</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Services"
            title="How We Help You Grow"
            subtitle="Comprehensive digital, academic, and AI services grouped for clarity."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.group}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-feature has-media group"
              >
                <div className="feature-media">
                  <img src={s.image} alt={s.imageAlt} loading="lazy" />
                  <span className="feature-number">0{i + 1}</span>
                </div>
                <div className="feature-body">
                  <h3>{s.group}</h3>
                  <ul className="space-y-2 mt-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-gray-500 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <TechStack />

      {/* Portfolio Preview */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Portfolio"
            title="Featured Work"
            subtitle="A selection of projects we are proud of."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 6).map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button to="/portfolio" variant="secondary">
              View All Projects <ArrowRight className="w-4 h-4 ml-2 inline" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Testimonials"
            title="What Clients Say"
            subtitle="Don't just take our word for it. Hear from the brands we have helped grow."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-yellow rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-brand-yellow-light rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-[Sora] text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Next Project?
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
              Let us turn your vision into a digital reality that exceeds expectations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button to="/portfolio" variant="secondary" size="lg">
                View Our Work <ArrowUpRight className="w-4 h-4 ml-2 inline" />
              </Button>
              <Button to="/contact" variant="outline-on-dark">
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Teaser */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: ContactMailIcon,
                text: contactEmail,
                hint: 'Email us anytime',
                href: emailHref,
              },
              {
                icon: ContactPhoneIcon,
                text: '0249363980 / 0593306215',
                hint: 'Call or chat on WhatsApp',
                href: phoneNumbers[0].tel,
              },
              {
                icon: WhatsAppIcon,
                text: '0249363980 / 0593306215',
                hint: 'Message us on WhatsApp',
                href: primaryWhatsAppUrl,
                external: true,
              },
            ].map((item, i) => (
              <motion.a
                key={item.hint}
                href={item.href}
                {...(item.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="p-8 card-feature group block"
              >
                <div className="feature-icon mx-auto mb-4">
                  <IconWrapper size="md" variant="contact" aria-label={item.hint}>
                    <item.icon className="w-6 h-6" />
                  </IconWrapper>
                </div>
                <p className="text-brand-blue-dark font-medium break-words group-hover:text-brand-blue transition-colors duration-300">{item.text}</p>
                <p className="text-gray-400 text-sm mt-1">{item.hint}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
