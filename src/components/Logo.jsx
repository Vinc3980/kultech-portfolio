import { Link } from 'react-router-dom';
import logoOnLight from '../assets/kultech-blue-yellow.png';
import logoOnDark from '../assets/kultech-white-yellow.png';

const sizes = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-14',
};

/**
 * tone="on-light"  → blue "KUL" + yellow "TECH" artwork for light surfaces
 * tone="on-dark"   → white "KUL" + yellow "TECH" artwork for blue/dark surfaces
 */
export default function Logo({ size = 'md', tone = 'on-light' }) {
  const src = tone === 'on-dark' ? logoOnDark : logoOnLight;

  return (
    <Link to="/" className="flex items-center select-none">
      <img
        src={src}
        alt="KULTECH"
        className={`${sizes[size] || sizes.md} w-auto object-contain`}
      />
    </Link>
  );
}
