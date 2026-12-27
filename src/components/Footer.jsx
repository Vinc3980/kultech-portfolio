import { Link } from 'react-router-dom';
import { Linkedin, Instagram, Twitter, Dribbble, Mail } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';
import { WhatsAppIcon } from './icons';
import { primaryWhatsAppUrl } from '../data/contact';

const quickLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Dribbble, href: '#', label: 'Dribbble' },
  {
    icon: WhatsAppIcon,
    href: primaryWhatsAppUrl,
    label: 'WhatsApp',
    external: true,
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-blue-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <Logo size="lg" tone="on-dark" />
            <p className="mt-4 text-white/60 text-sm leading-relaxed max-w-xs">
              Crafting digital experiences that inspire, engage, and deliver measurable results.
            </p>
          </div>

          <div>
            <h4 className="font-[Sora] font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/60 hover:text-brand-yellow text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Sora] font-semibold text-sm mb-4 uppercase tracking-wider">Stay Updated</h4>
            <p className="text-white/60 text-sm mb-4">Subscribe to our newsletter for the latest insights.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-l-xl bg-white/10 border border-white/20 text-white placeholder-white/40 text-sm outline-none focus:border-brand-yellow transition-colors"
              />
              <Button
                type="submit"
                variant="secondary"
                size="sm"
                className="rounded-l-none"
                aria-label="Subscribe to newsletter"
              >
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-[Sora] font-semibold text-sm mb-4 uppercase tracking-wider">Follow Us</h4>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  {...(social.external
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-brand-yellow hover:text-brand-blue-dark transition-colors duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-white/40 text-sm">
            &copy; {new Date().getFullYear()} KULTECH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
