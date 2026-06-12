import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    energie: {
      title: 'Energie',
      links: [
        { label: 'Photovoltaik', href: '/energie/photovoltaik' },
        { label: 'Wärmepumpen', href: '/energie/waermepumpen' },
        { label: 'Für Privat', href: '/energie#b2c' },
        { label: 'Für Unternehmen', href: '/energie#b2b' },
      ],
    },
    gewuerze: {
      title: 'Gewürze',
      links: [
        { label: 'Vanille', href: '/gewuerze/vanille' },
        { label: 'Pfeffer', href: '/gewuerze/pfeffer' },
        { label: 'Für Privat', href: '/gewuerze#b2c' },
        { label: 'Für Unternehmen', href: '/gewuerze#b2b' },
      ],
    },
    unternehmen: {
      title: 'Unternehmen',
      links: [
        { label: 'Über uns', href: '/ueber-uns' },
        { label: 'Referenzen', href: '/referenzen' },
        { label: 'FAQ', href: '/faq' },
        { label: 'Blog', href: '/blog' },
        { label: 'Kontakt', href: '/kontakt' },
      ],
    },
    rechtliches: {
      title: 'Rechtliches',
      links: [
        { label: 'Impressum', href: '/impressum' },
        { label: 'Datenschutz', href: '/datenschutz' },
        { label: 'AGB', href: '/agb' },
      ],
    },
  };

  return (
    <footer className="bg-ksph-blue-dark text-white">
      {/* Main Footer */}
      <div className="container-custom section">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Logo & Info */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <span className="font-heading font-bold text-2xl text-white">KS</span>
              <span className="font-heading font-bold text-2xl text-ksph-accent-gold">PH</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Ihr Partner für nachhaltige Energielösungen und Premium-Gewürze aus Direktimport.
            </p>
            <div className="space-y-3">
              <a href="tel:+49000000000" className="flex items-center text-gray-400 hover:text-white transition-colors">
                <Phone className="w-5 h-5 mr-3 text-ksph-accent" />
                +49 (0) 000 000 000
              </a>
              <a href="mailto:info@ksph.eu" className="flex items-center text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5 mr-3 text-ksph-accent" />
                info@ksph.eu
              </a>
              <div className="flex items-start text-gray-400">
                <MapPin className="w-5 h-5 mr-3 text-ksph-accent flex-shrink-0 mt-0.5" />
                <span>Musterstraße 1<br />67112 Römerberg</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="font-heading font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} KSPH. Alle Rechte vorbehalten.
            </p>
            <div className="flex items-center space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-ksph-accent hover:text-white transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-ksph-accent hover:text-white transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-ksph-accent hover:text-white transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
