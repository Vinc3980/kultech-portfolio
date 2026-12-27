import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import SectionBadge from '../components/SectionBadge';
import projects from '../data/projects';
import testimonials from '../data/testimonials';
import Watermark from '../components/Watermark';

const categories = ['All', ...new Set(projects.map((p) => p.category))];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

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
            <SectionBadge label="Portfolio" variant="on-dark" className="mb-5" />
            <h1 className="font-[Sora] text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Our Work
            </h1>
            <p className="text-white/60 text-lg max-w-xl">
              A curated collection of projects that showcase our capabilities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-20 md:py-28 bg-section-light bg-dot-premium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-brand-blue text-white'
                    : 'bg-white text-brand-blue-dark border border-brand-border hover:border-brand-blue hover:text-brand-blue'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-12">No projects found in this category.</p>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-section-alt">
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
              Have a Project in Mind?
            </h2>
            <p className="text-white/60 text-lg mb-8 max-w-2xl mx-auto">
              Let us help you create something extraordinary.
            </p>
            <Button to="/contact" variant="secondary" size="lg">
              Start a Project
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
