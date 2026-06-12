import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { FlameIcon, Check, ArrowRight, Building2, Globe, Truck, Shield } from 'lucide-react';

export default function PfefferB2BPage() {
  const industries = [
    { title: 'Gastronomie', desc: 'Für Restaurants' },
    { title: 'Lebensmittel', desc: 'Für Hersteller' },
    { title: 'Gewürzhandel', desc: 'Für Wiederverkäufer' },
    { title: 'Verarbeiter', desc: 'Für Industrie' },
  ];

  const services = [
    'Großgebinde ab 5 kg',
    'Private Label möglich',
    'Verschiedene Mahlgrade',
    'Konstante Qualität',
    'Herkunftsnachweise',
    'Regelmäßige Lieferung',
  ];

  return (
    <>
      <SEO
        title="Pfeffer für Gewerbe"
        description="Pfeffer für Gastronomie, Lebensmittelhersteller und Gewürzhandel. Großgebinde, Private Label und Premium-Qualität aus Direktimport."
        keywords="Pfeffer Großhandel, Pfeffer Gastronomie, Tellichery B2B"
        breadcrumbs={[
          { label: 'Gewürze', href: '/gewuerze' },
          { label: 'Pfeffer', href: '/gewuerze/pfeffer' },
          { label: 'Für Gewerbe', href: '/gewuerze/pfeffer/b2b' },
        ]}
      />

      <section className="relative min-h-[50vh] flex items-center">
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
            { label: 'Für Gewerbe', href: '/gewuerze/pfeffer/b2b' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Building2 className="w-4 h-4 mr-2" />
              Für Gewerbe
            </span>
            <h1 className="text-white mb-6">Pfeffer für Profis</h1>
            <p className="text-xl text-gray-300 mb-8">
              Gastronomie, Lebensmittelherstellung, Gewürzhandel: Premium-Pfeffer in Großgebinden.
            </p>
            <Link to="/kontakt" className="btn-primary">
              Offerte anfragen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Branchen</span>
            <h2 className="text-ksph-blue-dark mb-4">Für Ihre Branche</h2>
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

      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">B2B-Service</span>
              <h2 className="text-ksph-blue-dark mb-6">Zuverlässige Pfeffer-Lieferung</h2>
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

      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">Offerte für Ihren Bedarf</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Sprechen Sie uns an – wir erstellen ein individuelles Angebot.</p>
          <Link to="/kontakt" className="btn-white">
            Offerte anfragen
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
