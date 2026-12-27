import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import SectionBadge from '../components/SectionBadge';
import SectionHeading from '../components/SectionHeading';
import projects from '../data/projects';
import Watermark from '../components/Watermark';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-brand-bg">
        <div className="text-center">
          <h1 className="font-[Sora] text-4xl font-bold text-brand-blue-dark mb-4">Project Not Found</h1>
          <Button to="/portfolio" variant="secondary">Back to Portfolio</Button>
        </div>
      </main>
    );
  }

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main>
      {/* Header */}
      <section className="pt-32 pb-12 bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark relative overflow-hidden">
        <Watermark className="hidden md:block absolute top-24 right-8 lg:right-10 w-[240px] lg:w-[300px] opacity-20 select-none mix-blend-screen" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/portfolio"
              className="flex w-fit items-center gap-2 text-white/60 hover:text-brand-yellow text-sm mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </Link>
            <SectionBadge label={project.category} variant="on-dark" className="mb-4" />
            <h1 className="font-[Sora] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              {project.title}
            </h1>
            <p className="text-white/60 text-lg max-w-xl">{project.summary}</p>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 relative z-10 bg-brand-bg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full rounded-2xl shadow-brand-card-hover"
          />
        </motion.div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {project.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-service p-6 rounded-2xl text-center"
              >
                <div className="font-[Sora] text-2xl md:text-3xl font-bold text-brand-blue mb-1">{stat.value}</div>
                <p className="text-gray-400 text-xs uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-section-alt">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { title: 'Goals', text: project.goals },
              { title: 'Challenges', text: project.challenges },
              { title: 'Solutions', text: project.solutions },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="font-[Sora] font-bold text-brand-blue-dark text-lg mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Features"
            title="Key Features"
            subtitle="The core innovations that made this project successful."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {project.features.map((feat, i) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-service p-8 rounded-2xl transition-all relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-yellow scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <div className="w-12 h-12 rounded-2xl bg-brand-yellow/15 flex items-center justify-center mb-4">
                  <span className="text-brand-blue font-bold text-lg">{i + 1}</span>
                </div>
                <h3 className="font-[Sora] font-bold text-brand-blue-dark text-lg mb-2">{feat.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 md:py-28 bg-section-alt">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Gallery"
            title="Project Gallery"
          />
          <div className="grid md:grid-cols-3 gap-6">
            {project.gallery.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl overflow-hidden card-service transition-shadow"
              >
                <img src={img} alt={`${project.title} gallery ${i + 1}`} className="w-full aspect-video object-cover hover:scale-105 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="inline-block w-5 h-5 text-brand-yellow" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-600 text-lg italic mb-6">&ldquo;{project.testimonial.quote}&rdquo;</p>
            <img
              src={project.testimonial.avatar}
              alt={project.testimonial.name}
              className="w-14 h-14 rounded-full mx-auto mb-3 object-cover"
            />
            <p className="font-[Sora] font-semibold text-brand-blue-dark text-sm">{project.testimonial.name}</p>
            <p className="text-gray-400 text-xs">{project.testimonial.role}</p>
          </motion.div>
        </div>
      </section>

      {/* Next Project CTA */}
      <section className="py-16 bg-section-alt border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 rounded-2xl card-glass">
            <div>
              <p className="text-gray-400 text-sm mb-2">Next Project</p>
              <h3 className="font-[Sora] font-bold text-brand-blue-dark text-2xl">{nextProject.title}</h3>
            </div>
            <div className="flex gap-4">
              <Button to={`/portfolio/${nextProject.slug}`} variant="primary">
                View Project <ArrowRight className="w-4 h-4 ml-2 inline" />
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
