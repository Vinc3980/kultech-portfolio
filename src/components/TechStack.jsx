import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import TechIcon from './TechIcon';

const techs = [
  'React',
  'Tailwind',
  'Node.js',
  'WordPress',
  'Figma',
  'Adobe Photoshop',
  'Microsoft 365',
  'Windows',
  'Python',
  'TypeScript',
  'AWS',
  'Docker',
  'GraphQL',
  'PostgreSQL',
  'MongoDB',
  'Firebase',
];

function TechCard({ name }) {
  return (
    <div className="group flex flex-col items-center justify-center w-40 shrink-0 rounded-xl bg-white shadow-md border-2 border-transparent px-4 py-6 transition-all duration-300 hover:border-brand-aqua hover:-translate-y-1">
      <div className="w-12 h-12 text-brand-blue-dark transition-transform duration-300 group-hover:scale-110">
        <TechIcon name={name} />
      </div>
      <span className="mt-3 text-sm font-bold text-brand-blue-dark text-center leading-tight">
        {name}
      </span>
    </div>
  );
}

export default function TechStack() {
  const loop = [...techs, ...techs];
  return (
    <section className="py-20 md:py-28 bg-brand-sea-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Expertise"
          title="Our Tech Stack"
          subtitle="We use the best tools and technologies to build world-class digital products."
        />
      </div>

      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max gap-5 animate-marquee hover:[animation-play-state:paused]">
          {loop.map((name, i) => (
            <TechCard key={`${name}-${i}`} name={name} />
          ))}
        </div>
      </div>
    </section>
  );
}
