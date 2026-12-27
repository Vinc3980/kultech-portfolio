import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionBadge from './SectionBadge';

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/portfolio/${project.slug}`}
        className="group block rounded-2xl overflow-hidden card-service transition-all duration-500 hover:-translate-y-1 relative"
      >
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-blue scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-10" />
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-brand-blue-dark/0 group-hover:bg-brand-blue-dark/80 transition-all duration-500 flex items-center justify-center">
            <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 text-center px-6">
              <h3 className="text-white font-[Sora] font-bold text-xl mb-2">{project.title}</h3>
              <SectionBadge label={project.category} variant="on-dark" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
