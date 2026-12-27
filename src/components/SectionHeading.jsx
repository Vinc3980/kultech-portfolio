import { motion } from 'framer-motion';
import SectionBadge from './SectionBadge';

export default function SectionHeading({ badge, title, subtitle, center = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${center ? 'text-center' : ''}`}
    >
      {badge && (
        <div className="mb-5">
          <SectionBadge label={badge} variant={light ? 'on-dark' : 'eyebrow'} className={center ? 'mx-auto' : ''} />
        </div>
      )}
      <h2
        className={`font-[Sora] text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${
          light ? 'text-white' : 'text-brand-blue-dark'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg max-w-2xl ${center ? 'mx-auto' : ''} ${
          light ? 'text-white/60' : 'text-gray-500'
        }`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
