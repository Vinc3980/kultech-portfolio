import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import StatCounter from '../components/StatCounter';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import SectionBadge from '../components/SectionBadge';
import team from '../data/team';
import testimonials from '../data/testimonials';
import Watermark from '../components/Watermark';
import valueMissionImg from '../assets/about/value-mission.jpg';
import valuePeopleImg from '../assets/about/value-people.jpg';
import valueInnovationImg from '../assets/about/value-innovation.jpg';
import graphicDesignImg from '../assets/about/service-graphic-design.jpg';
import logoDesignImg from '../assets/about/service-logo-design.jpg';
import brandIdentityImg from '../assets/about/service-brand-identity.jpg';
import windowsInstallImg from '../assets/about/service-windows.jpg';
import microsoftSuiteImg from '../assets/about/service-microsoft-suite.jpg';
import systemConfigImg from '../assets/about/service-system-config.jpg';
import webDesignImg from '../assets/about/service-web-design.jpg';
import ecommerceImg from '../assets/about/service-ecommerce.jpg';
import managementSystemsImg from '../assets/about/service-management-systems.jpg';
import apiDevelopmentImg from '../assets/about/service-api-development.jpg';
import apiIntegrationImg from '../assets/about/service-api-integration.jpg';
import customSoftwareImg from '../assets/about/service-custom-software.jpg';
import finalYearProjectImg from '../assets/about/service-final-year-project.jpg';
import proposalDevelopmentImg from '../assets/about/service-proposal-development.jpg';
import powerpointImg from '../assets/about/service-powerpoint.jpg';
import questionnaireImg from '../assets/about/service-questionnaire.jpg';
import aiMlImg from '../assets/about/service-ai-ml.jpg';
import edgeAiImg from '../assets/about/service-edge-ai.jpg';
import tensorflowImg from '../assets/about/service-tensorflow.jpg';
import pytorchImg from '../assets/about/service-pytorch.jpg';

const values = [
  { image: valueMissionImg, imageAlt: 'Two colleagues shaking hands after a meeting', title: 'Mission Driven', desc: 'We exist to empower brands through transformative digital experiences that create lasting impact.' },
  { image: valuePeopleImg, imageAlt: 'Team collaborating around a table with laptops', title: 'People First', desc: 'Great work comes from great relationships. We invest in understanding your vision deeply.' },
  { image: valueInnovationImg, imageAlt: 'Earth seen from space at night with city lights', title: 'Innovation', desc: 'We stay ahead of trends and push boundaries to keep your brand relevant and competitive.' },
];

const stats = [
  { end: 100, suffix: '%', label: 'Client-Focused' },
  { end: 24, suffix: '/7', label: 'Dedicated Support' },
  { end: 1, suffix: '', label: 'Modern Tech Stack' },
  { end: 0, suffix: '', label: 'Compromise on Quality', displayValue: 'Zero' },
];

const serviceCategories = [
  {
    id: 'design',
    badge: 'Design Services',
    title: 'Design That Makes You Stand Out',
    desc: 'Your brand deserves a visual identity that commands attention. We craft design systems, logos, and graphic assets that are consistent, memorable, and built for every touchpoint, digital and print.',
    color: 'from-brand-blue to-brand-blue-dark',
    items: [
      { image: graphicDesignImg, imageAlt: 'Tablet displaying design software icons beside a keyboard', title: 'Graphic Design', desc: 'Marketing materials, social media assets, presentations, print collateral, and visual content for every channel.' },
      { image: logoDesignImg, imageAlt: 'Designer sketching logo concepts on a tablet with a stylus', title: 'Logo Design', desc: 'Custom logo marks, wordmarks, and full logo systems with usage guidelines for print and digital.' },
      { image: brandIdentityImg, imageAlt: 'Open brand guidelines with color swatches and a logo', title: 'Brand Identity', desc: 'Complete brand kits including color palettes, typography, imagery style, and brand voice documentation.' },
    ],
  },
  {
    id: 'it',
    badge: 'IT & Software Setup',
    title: 'Get Your Infrastructure Right From Day One',
    desc: 'Moving into a new office? Onboarding a team? We handle the full spectrum of IT setup, from operating systems to productivity suites, so your team can focus on what matters.',
    color: 'from-brand-blue-dark to-brand-blue-deep',
    items: [
      { image: windowsInstallImg, imageAlt: 'Laptop showing the Windows lock screen', title: 'Windows Installation', desc: 'Clean Windows installs, driver setup, updates, and performance optimization for desktops and laptops.' },
      { image: microsoftSuiteImg, imageAlt: 'Laptop, notebook, and coffee on a bright workspace desk', title: 'Microsoft Suite Setup', desc: 'Office 365, Microsoft Teams, Outlook, and full suite installation with account configuration and training.' },
      { image: systemConfigImg, imageAlt: 'Server racks with network cabling in a data room', title: 'System Configuration', desc: 'Network setup, printer configuration, security settings, backup solutions, and ongoing tech support.' },
    ],
  },
  {
    id: 'web',
    badge: 'Web & Digital Solutions',
    title: 'Digital Experiences That Convert',
    desc: 'From single-page landing sites to full-scale e-commerce platforms and enterprise management systems, we design and build web solutions that are fast, beautiful, and purposeful.',
    color: 'from-brand-blue to-brand-yellow-dark',
    items: [
      { image: webDesignImg, imageAlt: 'Hand sketching website wireframes on paper', title: 'Website Design & Development', desc: 'Custom-coded or CMS-based websites with responsive design, SEO fundamentals, and performance optimization.' },
      { image: ecommerceImg, imageAlt: 'Customer tapping a card at a checkout counter', title: 'E-Commerce Platforms', desc: 'Full online stores with product management, payment processing, inventory tracking, and order fulfillment.' },
      { image: managementSystemsImg, imageAlt: 'Analytics dashboard with charts on a dark screen', title: 'Management & Information Systems', desc: 'Internal dashboards, CRM integrations, data visualization tools, and business intelligence platforms.' },
    ],
  },
  {
    id: 'development',
    badge: 'Custom Development',
    title: 'Software Built Around Your Workflow',
    desc: 'Off-the-shelf tools don\'t always fit. We build custom applications, APIs, and integrations designed specifically for how your business operates: scalable, secure, and maintainable.',
    color: 'from-brand-blue-dark to-brand-blue',
    items: [
      { image: apiDevelopmentImg, imageAlt: 'Laptop screen showing code in a dark editor', title: 'Custom API Development', desc: 'RESTful and GraphQL APIs built for your specific data needs, with documentation and versioning.' },
      { image: apiIntegrationImg, imageAlt: 'Close-up of a circuit board with electronic components', title: 'API Integration', desc: 'Connecting third-party services, payment gateways, CRMs, and legacy systems into unified workflows.' },
      { image: customSoftwareImg, imageAlt: 'Colorful programming code on a computer screen', title: 'Custom Software', desc: 'Tailored applications for individuals, businesses, and organizations, from internal tools to client-facing platforms.' },
    ],
  },
  {
    id: 'academic',
    badge: 'Academic Services',
    title: 'Practical Support for Academic Projects',
    desc: 'Whether you are starting a final year project or preparing a presentation, we help you plan, structure, research, and document your work with clarity. Every deliverable is shaped around your topic, department guidelines, and timeline.',
    color: 'from-brand-blue-dark to-brand-yellow-dark',
    items: [
      { image: finalYearProjectImg, imageAlt: 'Student typing on a laptop beside open books and notes on a desk', title: 'Final Year Project & Documentation', desc: 'Topic refinement, system planning, implementation guidance, and clear documentation that walks through every stage of your project.' },
      { image: powerpointImg, imageAlt: 'Presenter explaining slides on a projected screen to a seated audience', title: 'PowerPoint Presentation', desc: 'Clean, professional slide decks for project defenses, seminars, and business pitches with clear visuals and a speaker-ready flow.' },
      { image: proposalDevelopmentImg, imageAlt: 'Two colleagues planning project ideas with colorful sticky notes on a whiteboard', title: 'Project Topics & Proposal Development', desc: 'Well-scoped, research-ready topics with a structured proposal covering problem statement, objectives, scope, and methodology.' },
      { image: questionnaireImg, imageAlt: 'Close-up of a person completing a printed questionnaire with a pen', title: 'Questionnaire Design & Assignments', desc: 'Research questionnaires with relevant questions, rating scales, and clean formatting, plus well-structured written assignments.' },
    ],
  },
  {
    id: 'ai',
    badge: 'AI & Machine Learning',
    title: 'Applied AI That Solves Real Problems',
    desc: 'We turn data into working intelligent systems, from model training and evaluation to deployment on cloud servers or edge devices. Whether you need a TensorFlow pipeline, a PyTorch model, or a lightweight edge AI build, we deliver practical solutions you can run and maintain.',
    color: 'from-brand-blue-dark to-brand-blue',
    items: [
      { image: aiMlImg, imageAlt: 'Robotic hand reaching toward a glowing network of connected nodes', title: 'AI & Machine Learning', desc: 'Model selection, training, evaluation, and integration for prediction, classification, computer vision, and natural language tasks.' },
      { image: edgeAiImg, imageAlt: 'Raspberry Pi circuit board resting on a wooden desk', title: 'Working with Edge AI', desc: 'Optimized models that run on Raspberry Pi, IoT boards, and local devices, with sensor integration and low-latency on-device inference.' },
      { image: tensorflowImg, imageAlt: 'Abstract layered dataflow composition with bold blocks and geometric panels', title: 'TensorFlow', desc: 'Production-ready TensorFlow pipelines, model conversion, and lightweight edge deployment with TensorFlow Lite.' },
      { image: pytorchImg, imageAlt: 'Laptop showing a code editor with Python code in a dark room', title: 'PyTorch', desc: 'Flexible PyTorch model development, experiment tracking, and deployment-ready inference code for research and products.' },
    ],
  },
];

const partnerLogos = ['React', 'Node.js', 'AWS', 'Figma', 'Tailwind', 'Vercel'];

export default function About() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
      }
    }
  }, [location]);

  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark relative overflow-hidden">
        <Watermark className="hidden md:block absolute top-24 right-8 lg:right-10 w-[240px] lg:w-[300px] opacity-20 select-none mix-blend-screen" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionBadge label="About Us" variant="on-dark" className="mb-5" />
            <h1 className="font-[Sora] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              About KULTECH
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              A newly launched agency with big ambitions and modern capabilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-28 bg-brand-bg bg-dot-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-[Sora] text-3xl md:text-4xl font-bold text-brand-blue-dark mb-6">
                Our Story
              </h2>
              <p className="text-gray-500 leading-relaxed mb-4">
                KULTECH was founded on a clear belief: businesses deserve a single, reliable partner for all their digital and IT needs, not a patchwork of freelancers and disconnected vendors.
              </p>
              <p className="text-gray-500 leading-relaxed mb-4">
                We are a newly launched agency with a team of skilled designers, developers, and IT professionals ready to deliver from day one. Our offering is intentionally broad: graphic design, logo creation, website development, e-commerce platforms, custom software, APIs, full IT setup including Windows and Microsoft Suite installation, academic project support, and applied AI and machine learning.
              </p>
              <p className="text-gray-500 leading-relaxed">
                We may be new, but we are built for the modern web, using current frameworks, best practices, and a relentless focus on getting it right for every client.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <img
                src="https://picsum.photos/seed/kultech-story/800/600"
                alt="KULTECH story"
                className="rounded-2xl shadow-brand-card-hover w-full"
              />
              <div className="absolute -top-6 -right-6 w-24 h-24 border-4 border-brand-yellow rounded-2xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Values"
            title="What Drives Us"
            subtitle="Our core values shape every decision we make and every project we deliver."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card-feature has-media group"
              >
                <div className="feature-media">
                  <img src={v.image} alt={v.imageAlt} loading="lazy" />
                  <span className="feature-number">0{i + 1}</span>
                </div>
                <div className="feature-body">
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 md:py-28 bg-brand-blue-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              stat.displayValue ? (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="font-[Sora] text-4xl md:text-5xl font-bold text-brand-yellow mb-2">
                    {stat.displayValue}
                  </div>
                  <p className="text-white/60 text-sm font-medium uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ) : (
                <StatCounter key={stat.label} {...stat} />
              )
            ))}
          </div>
        </div>
      </section>

      {/* Services: Detailed Sections */}
      {serviceCategories.map((service, idx) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-20 md:py-28 ${idx % 2 === 0 ? 'bg-section-light bg-dot-premium' : 'bg-section-alt'}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className={`grid lg:grid-cols-2 gap-16 items-start ${idx % 2 !== 0 ? 'lg:direction-rtl' : ''}`}>
              <motion.div
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <SectionBadge label={service.badge} className="mb-5" />
                <h2 className="font-[Sora] text-3xl md:text-4xl font-bold text-brand-blue-dark mb-6">
                  {service.title}
                </h2>
                <p className="text-gray-500 leading-relaxed mb-8">
                  {service.desc}
                </p>
                <Button to="/contact" variant="primary">
                  Get a Quote <ArrowRight className="w-4 h-4 ml-2 inline" />
                </Button>
              </motion.div>

              <div className="space-y-5">
                {service.items.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="card-service p-5 sm:p-6 rounded-2xl flex flex-col sm:flex-row gap-5 group"
                  >
                    <div className="w-full sm:w-36 md:w-40 lg:w-44 shrink-0 aspect-[4/3] rounded-xl overflow-hidden bg-brand-bg">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-[Sora] font-bold text-brand-blue-dark mb-1.5">{item.title}</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Team */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Team"
            title="Meet the People"
            subtitle="The talented individuals behind every successful project."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="card-service rounded-2xl overflow-hidden group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-[Sora] font-bold text-brand-blue-dark">{member.name}</h3>
                  <p className="text-brand-yellow-dark text-sm font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Partners */}
      <section className="py-16 bg-section-alt border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="text-center text-gray-400 text-sm font-medium uppercase tracking-wider mb-8">Built With Modern Technology</p>
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {partnerLogos.map((logo) => (
              <span key={logo} className="text-gray-300 font-[Sora] font-bold text-xl md:text-2xl hover:text-brand-blue transition-colors duration-300 cursor-default">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Testimonials"
            title="Client Feedback"
            subtitle="What our clients say about working with us."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-brand-blue-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-[Sora] text-3xl md:text-5xl font-bold text-white mb-6">
              Let&apos;s Work Together
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
              Have a project in mind? We would love to hear about it.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button to="/portfolio" variant="secondary" size="lg">
                View Our Work <ArrowRight className="w-4 h-4 ml-2 inline" />
              </Button>
              <Button to="/contact" variant="outline-on-dark">
                Get in Touch
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
