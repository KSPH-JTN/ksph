import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { FlameIcon, Check, ChevronRight, Phone, ArrowRight, Home, Building2, Globe, Award, Shield } from 'lucide-react';

export default function PfefferPage() {
  const varieties = [
    {
      title: 'Tellichery Pfeffer',
      origin: 'Kerala, Indien',
      description: 'Feinster schwarzer Pfeffer mit komplexem Aroma. Gilt als der beste Pfeffer der Welt.',
      flavor: 'Fruchtig, komplex, harmonisch',
    },
    {
      title: 'Kampot Pfeffer',
      origin: 'Kambodscha',
      description: 'Begehrter Gourmet-Pfeffer mit geschützter Herkunftsbezeichnung.',
      flavor: 'Blumig, frisch, elegant',
    },
    {
      title: 'Grüner Pfeffer',
      origin: 'Vietnam',
      description: 'Frisch und mild. Ideal für Saucen und asiatische Küche.',
      flavor: 'Frisch, mild, leicht scharf',
    },
  ];

  return (
    <>
      <SEO
        title="Premium Pfeffer"
        description="Tellichery, Kampot und mehr: Premium-Pfeffersorten aus Direktimport für Privatköche und Profis. Höchste Qualität, transparente Herkunft."
        keywords="Pfeffer kaufen, Tellichery Pfeffer, Kampot Pfeffer, Premium Pfeffer Deutschland"
        breadcrumbs={[
          { label: 'Gewürze', href: '/gewuerze' },
          { label: 'Pfeffer', href: '/gewuerze/pfeffer' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1599909533681-7f8bbd7a7c8e?auto=format&fit=crop&w=2000&q=80"
            alt="Pfeffer"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Gewürze', href: '/gewuerze' },
            { label: 'Pfeffer', href: '/gewuerze/pfeffer' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-medium mb-6">
              <FlameIcon className="w-4 h-4 mr-2" />
              Premium Pfeffer
            </span>
            <h1 className="text-white mb-6">
              Pfeffer in Perfektion
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Ausgewählte Pfeffersorten aus den besten Anbaugebieten weltweit. Tellichery, Kampot und mehr.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Anfrage senden
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <div className="flex gap-3">
                <Link to="/gewuerze/pfeffer/b2c" className="btn-outline-white text-sm py-3">
                  <Home className="w-4 h-4 mr-2" />
                  Privat
                </Link>
                <Link to="/gewuerze/pfeffer/b2b" className="btn-outline-white text-sm py-3">
                  <Building2 className="w-4 h-4 mr-2" />
                  Gewerbe
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Varieties */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Sorten</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Pfeffer-Varietäten
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {varieties.map((variety, index) => (
              <div key={index} className="card p-8">
                <div className="text-red-500 text-4xl font-heading font-bold mb-2">
                  {variety.origin}
                </div>
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">
                  {variety.title}
                </h3>
                <p className="text-ksph-text-secondary mb-4">{variety.description}</p>
                <div className="inline-block px-3 py-1 bg-ksph-accent/10 rounded-full text-sm text-ksph-accent">
                  {variety.flavor}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forms */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Formen</span>
            <h2 className="text-ksph-blue-dark mb-4">
              In jeder gewünschten Form
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Ganze Körner', desc: 'Für Pfeffermühlen' },
              { title: 'Gemahlen', desc: 'Frisch gemahlen' },
              { title: 'Gemischt', desc: 'Pfeffermischungen' },
            ].map((form, index) => (
              <div key={index} className="card p-6 text-center">
                <h4 className="font-heading font-semibold text-ksph-blue-dark mb-2">{form.title}</h4>
                <p className="text-sm text-ksph-text-secondary">{form.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Premium-Pfeffer anfragen
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Sprechen Sie uns an – wir beraten Sie gerne.
          </p>
          <Link to="/kontakt" className="btn-white">
            Anfrage senden
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
