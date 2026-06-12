import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Leaf, Check, ChevronRight, ArrowRight, Building2, Shield, Award, Truck, Globe } from 'lucide-react';

export default function VanilleB2BPage() {
  const industries = [
    { title: 'Patisserie', desc: 'Für Torten, Pralinen, Desserts' },
    { title: 'Backwaren', desc: 'Für Backwaren-Herstellung' },
    { title: 'Speiseeis', desc: 'Für Eis-Manufakturen' },
    { title: 'Lebensmittel', desc: 'Für Hersteller' },
  ];

  const services = [
    'Großgebinde ab 1 kg',
    'Private Label möglich',
    'Bio-Zertifizierung',
    'Herkunftsnachweise',
    'Konstante Qualität',
    'Regelmäßige Lieferung',
  ];

  return (
    <>
      <SEO
        title="Vanille für Gewerbe"
        description="Vanille für Gastronomie, Patisserie und Lebensmittelherstellung. Großgebinde, Private Label und Bio-Zertifizierung. Direktimport aus Madagaskar."
        keywords="Vanille Großhandel, Vanille Gastronomie, Vanille Hersteller, Bourbon Vanille B2B"
        breadcrumbs={[
          { label: 'Gewürze', href: '/gewuerze' },
          { label: 'Vanille', href: '/gewuerze/vanille' },
          { label: 'Für Gewerbe', href: '/gewuerze/vanille/b2b' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1612445062892-0710670e6c68?auto=format&fit=crop&w=2000&q=80"
            alt="Vanilleschoten"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Gewürze', href: '/gewuerze' },
            { label: 'Vanille', href: '/gewuerze/vanille' },
            { label: 'Für Gewerbe', href: '/gewuerze/vanille/b2b' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Building2 className="w-4 h-4 mr-2" />
              Für Gewerbe
            </span>
            <h1 className="text-white mb-6">
              Vanille für Profis
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Gastronomie, Patisserie, Lebensmittelherstellung: Premium-Vanille in Großgebinden direkt importiert.
            </p>
            <Link to="/kontakt" className="btn-primary">
              Offerte anfragen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Branchen</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Für Ihre Branche
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="card p-6 text-center">
                <h4 className="font-heading font-semibold text-ksph-blue-dark mb-2">{industry.title}</h4>
                <p className="text-sm text-ksph-text-secondary">{industry.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* B2B Services */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">B2B-Service</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Zuverlässiger Partner für Ihr Gewürzbedarf
              </h2>
              <ul className="grid grid-cols-2 gap-4 mb-8">
                {services.map((service, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{service}</span>
                  </li>
                ))}
              </ul>
              <Link to="/kontakt" className="btn-primary">
                Offerte anfragen
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Globe className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-ksph-blue-dark">Direktimport</h4>
                  <p className="text-sm text-ksph-text-secondary">Keine Zwischenhändler – bessere Preise, transparente Lieferkette.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Truck className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-ksph-blue-dark">Verlässliche Lieferung</h4>
                  <p className="text-sm text-ksph-text-secondary">Pünktlich und regelmäßig. Lagerfähigkeit garantiert.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Shield className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-ksph-blue-dark">Qualitätsgarantie</h4>
                  <p className="text-sm text-ksph-text-secondary">Konstante Premium-Qualität aus einer einzigen Quelle.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Offerte für Ihre Bedürfnisse
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Sprechen Sie uns an – wir erstellen ein individuelles Angebot für Ihr Unternehmen.
          </p>
          <Link to="/kontakt" className="btn-white">
            Offerte anfragen
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
