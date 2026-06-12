import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Flame, Check, ChevronRight, Phone, ArrowRight, Building2, Shield, BarChart3, Factory, Warehouse, Store, ThermometerSun } from 'lucide-react';

export default function WaermepumpenB2BPage() {
  const industrySolutions = [
    {
      icon: Factory,
      title: 'Produktion & Industrie',
      description: 'Prozesswärme und Heizung für Industrie.',
      features: ['> 90°C Prozesswärme', 'Groß-Wärmepumpen', 'Wärmerückgewinnung'],
    },
    {
      icon: Warehouse,
      title: 'Lager & Logistik',
      description: 'Effiziente Beheizung großer Hallen.',
      features: ['Nutzung von Abwärme', 'E-Mobilität integrierbar', 'Fußboden- und Hallenheizung'],
    },
    {
      icon: Store,
      title: 'Mehrfamilienhäuser',
      description: 'Zentrale Wärmeversorgung für Wohngebäude.',
      features: ['Nahwärme-Systeme', 'Contracting möglich', 'Mieterstrom-Kombination'],
    },
  ];

  return (
    <>
      <SEO
        title="Wärmepumpen für Unternehmen"
        description="Wärmepumpen für Unternehmen, Immobilien und Industrie in Römerberg, Speyer und Rhein-Pfalz-Kreis. Prozesswärme, Nahwärme und Energiemanagement. Jetzt beraten lassen!"
        keywords="Wärmepumpe Gewerbe, Industrielle Wärmepumpe, Nahwärme Unternehmen, Wärmepumpe Mehrfamilienhaus, Contracting"
        breadcrumbs={[
          { label: 'Energie', href: '/energie' },
          { label: 'Wärmepumpen', href: '/energie/waermepumpen' },
          { label: 'Für Unternehmen', href: '/energie/waermepumpen/b2b' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
            alt="Gewerbeimmobilie"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Energie', href: '/energie' },
            { label: 'Wärmepumpen', href: '/energie/waermepumpen' },
            { label: 'Für Unternehmen', href: '/energie/waermepumpen/b2b' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Building2 className="w-4 h-4 mr-2" />
              Für Unternehmen
            </span>
            <h1 className="text-white mb-6">
              Effiziente Wärme für Ihr Unternehmen
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Industrielle Wärmepumpen, Nahwärmesysteme und Prozesswärme. Ingenieurtechnische Planung und wirtschaftliche Optimierung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Beratung anfragen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="tel:+49000000000" className="btn-outline-white">
                <Phone className="mr-2 w-5 h-5" />
                Jetzt anrufen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Branchenlösungen</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Wärmepumpen für Ihre Branche
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {industrySolutions.map((solution, index) => (
              <div key={index} className="card p-8">
                <div className="w-14 h-14 rounded-xl bg-ksph-accent/10 flex items-center justify-center mb-6">
                  <solution.icon className="w-7 h-7 text-ksph-accent" />
                </div>
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-3">{solution.title}</h3>
                <p className="text-ksph-text-secondary mb-4">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <Check className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">Leistungen</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Ingenieurtechnische Kompetenz
              </h2>
              <ul className="space-y-4">
                {[
                  'Wärmebedarfsanalyse und Lastprofil',
                  'Wirtschaftlichkeitsberechnung mit Förderung',
                  'Anlagenauslegung und Engineering',
                  'Groß-Wärmepumpen bis MW-Bereich',
                  'Nahwärmesysteme projektieren',
                  'Contracting-Modelle',
                  'Integration in Energiemanagement',
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1504609773096-104ff2f73cc4?auto=format&fit=crop&w=800&q=80"
                alt="Industrielle Heizung"
                className="rounded-xl shadow-lg"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Ihr Projekt professionell planen
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Wir analysieren Ihre Situation und erstellen ein Wirtschaftlichkeitsgutachten.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakt" className="btn-white">
              Beratung anfragen
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <a href="tel:+49000000000" className="btn-outline-white">
              <Phone className="mr-2 w-5 h-5" />
              Jetzt anrufen
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
