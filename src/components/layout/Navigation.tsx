import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Sun, Flame, FlameIcon, Leaf, ChevronRight } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveMegaMenu(null);
  }, [location.pathname]);

  const menuItems = [
    {
      label: 'Energie',
      href: '/energie',
      megaMenu: {
        title: 'Energielösungen',
        description: 'Nachhaltige Energie für Ihr Zuhause oder Unternehmen',
        items: [
          {
            label: 'Photovoltaik',
            href: '/energie/photovoltaik',
            icon: Sun,
            description: 'Solaranlagen für Eigenstrom',
            subItems: [
              { label: 'Für Privat', href: '/energie/photovoltaik/b2c' },
              { label: 'Für Unternehmen', href: '/energie/photovoltaik/b2b' },
            ],
          },
          {
            label: 'Wärmepumpen',
            href: '/energie/waermepumpen',
            icon: Flame,
            description: 'Effiziente Heizsysteme',
            subItems: [
              { label: 'Für Privat', href: '/energie/waermepumpen/b2c' },
              { label: 'Für Unternehmen', href: '/energie/waermepumpen/b2b' },
            ],
          },
        ],
      },
    },
    {
      label: 'Gewürze',
      href: '/gewuerze',
      megaMenu: {
        title: 'Premium Gewürze',
        description: 'Feinste Vanille und Pfeffer aus Direktimport',
        items: [
          {
            label: 'Vanille',
            href: '/gewuerze/vanille',
            icon: Leaf,
            description: 'Bourbon-Vanille in Premium-Qualität',
            subItems: [
              { label: 'Für Privat', href: '/gewuerze/vanille/b2c' },
              { label: 'Für Unternehmen', href: '/gewuerze/vanille/b2b' },
            ],
          },
          {
            label: 'Pfeffer',
            href: '/gewuerze/pfeffer',
            icon: FlameIcon,
            description: 'Ausgewählte Pfeffersorten weltweit',
            subItems: [
              { label: 'Für Privat', href: '/gewuerze/pfeffer/b2c' },
              { label: 'Für Unternehmen', href: '/gewuerze/pfeffer/b2b' },
            ],
          },
        ],
      },
    },
    { label: 'Referenzen', href: '/referenzen' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Über uns', href: '/ueber-uns' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'nav-scrolled py-3' : 'bg-transparent py-4'
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="flex items-center">
              <span className={`font-heading font-bold text-2xl ${isScrolled ? 'text-ksph-blue-dark' : 'text-white'}`}>
                KS
              </span>
              <span className={`font-heading font-bold text-2xl ${isScrolled ? 'text-ksph-accent' : 'text-ksph-accent-gold'}`}>
                PH
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.megaMenu && setActiveMegaMenu(item.label)}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <Link
                  to={item.href}
                  className={`nav-link flex items-center ${
                    isScrolled ? '' : 'text-white hover:text-white'
                  } ${location.pathname.startsWith(item.href) ? 'text-ksph-accent' : ''}`}
                >
                  {item.label}
                  {item.megaMenu && <ChevronDown className="ml-1 w-4 h-4" />}
                </Link>

                {/* Mega Menu */}
                {item.megaMenu && activeMegaMenu === item.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[600px]">
                    <div className="bg-white rounded-xl shadow-2xl border border-ksph-gray-200 p-6 animate-fade-in">
                      <div className="mb-4">
                        <h3 className="text-lg font-heading font-semibold text-ksph-blue-dark">
                          {item.megaMenu.title}
                        </h3>
                        <p className="text-sm text-gray-500">{item.megaMenu.description}</p>
                      </div>
                      <div className="grid gap-4">
                        {item.megaMenu.items.map((subItem) => (
                          <div key={subItem.href} className="group">
                            <Link
                              to={subItem.href}
                              className="flex items-start p-3 rounded-lg hover:bg-ksph-gray-100 transition-colors"
                            >
                              <div className="w-10 h-10 rounded-lg bg-ksph-accent/10 flex items-center justify-center mr-3 group-hover:bg-ksph-accent/20 transition-colors">
                                <subItem.icon className="w-5 h-5 text-ksph-accent" />
                              </div>
                              <div className="flex-1">
                                <h4 className="font-semibold text-ksph-blue-dark group-hover:text-ksph-accent transition-colors">
                                  {subItem.label}
                                </h4>
                                <p className="text-sm text-gray-500">{subItem.description}</p>
                              </div>
                            </Link>
                            {subItem.subItems && (
                              <div className="ml-13 mt-1 flex gap-4 text-sm">
                                {subItem.subItems.map((subSubItem) => (
                                  <Link
                                    key={subSubItem.href}
                                    to={subSubItem.href}
                                    className="text-gray-600 hover:text-ksph-accent transition-colors"
                                  >
                                    {subSubItem.label}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link to="/kontakt" className="btn-primary">
              Kostenlose Beratung
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 ${isScrolled ? 'text-ksph-blue-dark' : 'text-white'}`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-4">
            <div className="bg-white rounded-xl shadow-xl p-4 max-h-[80vh] overflow-y-auto">
              {menuItems.map((item) => (
                <div key={item.label}>
                  <Link
                    to={item.href}
                    className={`block py-3 px-4 font-medium hover:bg-ksph-gray-100 rounded-lg ${
                      location.pathname.startsWith(item.href) ? 'text-ksph-accent' : 'text-gray-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.megaMenu && (
                    <div className="pl-4 pb-2">
                      {item.megaMenu.items.map((subItem) => (
                        <div key={subItem.href}>
                          <Link
                            to={subItem.href}
                            className="block py-2 px-4 text-sm text-gray-600 hover:text-ksph-accent"
                          >
                            {subItem.label}
                          </Link>
                          {subItem.subItems && (
                            <div className="pl-4">
                              {subItem.subItems.map((subSubItem) => (
                                <Link
                                  key={subSubItem.href}
                                  to={subSubItem.href}
                                  className="block py-1.5 px-4 text-sm text-gray-500 hover:text-ksph-accent"
                                >
                                  {subSubItem.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link to="/kontakt" className="btn-primary w-full mt-4">
                Kostenlose Beratung
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
