import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Flame, Check, ChevronRight, Phone, ArrowRight, Home, Building2, Shield, Award, Leaf, Thermometer, Wind, Droplets } from 'lucide-react';

export default function WaermepumpenPage() {
  const types = [
    {
      icon: Wind,
      title: 'Luftwärmepumpe',
      description: 'Flexibel einsetzbar für Neubau und Bestand.',
      features: ['Einfache Installation', 'Günstigste Variante', 'Außen- und Innenaufstellung'],
    },
    {
      icon: Droplets,
      title: 'Erdwärmepumpe',
      description: 'Höchste Effizienz durch konstante Erdtemperatur.',
      features: ['Höchster COP', 'Lange Lebensdauer', 'Förderung möglich'],
    },
    {
      icon: Thermometer,
      title: 'Hybrid-System',
      description: 'Kombination mit Gas oder Solar für maximale Flexibilität.',
      features: [' optimale Auslastung', 'Sicherheitsausfall', 'Bestandsgebäude'],
    },
  ];

  return (
    <>
      <SEO
        title="Wärmepumpen"
        description="Wärmepumpen von KSPH: Effiziente Heizsysteme für Neubau und Bestand in Römerberg, Speyer und Rhein-Pfalz-Kreis. Luft- und Erdwärmepumpen mit staatlicher Förderung."
        keywords="Wärmepumpe Römerberg, Erdwärmepumpe Speyer, Luftwärmepumpe Rhein-Pfalz-Kreis, Wärmepumpe Installation, effiziente Heizung"
        breadcrumbs={[
          { label: 'Energie', href: '/energie' },
          { label: 'Wärmepumpen', href: '/energie/waermepumpen' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=2000&q=80"
            alt="Moderne Wärmepumpe"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Energie', href: '/energie' },
            { label: 'Wärmepumpen', href: '/energie/waermepumpen' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-red-500/20 text-red-400 rounded-full text-sm font-medium mb-6">
              <Flame className="w-4 h-4 mr-2" />
              Wärmepumpen
            </span>
            <h1 className="text-white mb-6">
              Zukunft der Heizungstechnik
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Effiziente Wärmepumpensysteme für Neubau und Bestand. Bis zu 70% staatlich gefördert und professionell installiert.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Förderung prüfen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <div className="flex gap-3">
                <Link to="/energie/waermepumpen/b2c" className="btn-outline-white text-sm py-3">
                  <Home className="w-4 h-4 mr-2" />
                  Privat
                </Link>
                <Link to="/energie/waermepumpen/b2b" className="btn-outline-white text-sm py-3">
                  <Building2 className="w-4 h-4 mr-2" />
                  Geschäft
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Types */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Technologien</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Die richtige Wärmepumpe für Ihr Projekt
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {types.map((type, index) => (
              <div key={index} className="card p-8">
                <div className="w-14 h-14 rounded-xl bg-ksph-accent/10 flex items-center justify-center mb-6">
                  <type.icon className="w-7 h-7 text-ksph-accent" />
                </div>
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-3">{type.title}</h3>
                <p className="text-ksph-text-secondary mb-4">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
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

      {/* Funding */}
      <section className="section section-blue">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-6">
                Staatliche Förderung
              </span>
              <h2 className="text-white mb-6">
                Bis zu 70% Förderung möglich
              </h2>
              <p className="text-gray-300 mb-6">
                Wärmepumpen werden staatlich massiv gefördert. Wir beraten Sie zu allen verfügbaren Programmen.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'BEG-Förderung bis 70%',
                  'KfW-Darlehen ohne Zinsen',
                  'Regionale Zuschüsse',
                  'Steuerliche Vorteile',
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-200">
                    <Check className="w-5 h-5 text-ksph-accent-gold mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/kontakt" className="btn-white">
                Fördercheck anfragen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="bg-white/10 rounded-xl p-8 backdrop-blur-sm">
              <h3 className="text-white font-heading font-semibold text-xl mb-6">Förderbeispiel</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-300">
                  <span>Wärmepumpe 10 kW</span>
                  <span>ca. 25.000 €</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Installation</span>
                  <span>ca. 8.000 €</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Altanlagen-Entsorgung</span>
                  <span>ca. 2.000 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-white font-semibold">
                  <span>Gesamt</span>
                  <span>ca. 35.000 €</span>
                </div>
                <div className="flex justify-between text-green-400">
                  <span>- BEG-Förderung (50%)</span>
                  <span>- 17.500 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-ksph-accent-gold font-bold text-lg">
                  <span>Ihre Investition</span>
                  <span>ca. 17.500 €</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2C/B2B Split */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <Link to="/energie/waermepumpen/b2c" className="card p-8 group">
              <div className="flex items-center mb-4">
                <Home className="w-8 h-8 text-ksph-accent mr-3" />
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl">Für Privat</h3>
              </div>
              <p className="text-ksph-text-secondary mb-6">
                Einfamilienhaus, Bestandsgebäude oder Neubau? Wir finden die optimale Lösung.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Neubau-Optimierung
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Bestandsgebäude-Modernisierung
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Hybrid-Systeme möglich
                </li>
              </ul>
              <span className="text-ksph-accent font-medium group-hover:translate-x-2 inline-flex items-center transition-transform">
                Mehr erfahren <ChevronRight className="w-5 h-5 ml-1" />
              </span>
            </Link>

            <Link to="/energie/waermepumpen/b2b" className="card p-8 group">
              <div className="flex items-center mb-4">
                <Building2 className="w-8 h-8 text-ksph-accent mr-3" />
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl">Für Unternehmen</h3>
              </div>
              <p className="text-ksph-text-secondary mb-6">
                Gewerbeimmobilien, Mehrfamilienhäuser oder Industriebauten effizient heizen.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Großanlagen & Nahwärme
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Energieconcept
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Contracting-Modelle
                </li>
              </ul>
              <span className="text-ksph-accent font-medium group-hover:translate-x-2 inline-flex items-center transition-transform">
                Mehr erfahren <ChevronRight className="w-5 h-5 ml-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-dark">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Jetzt Fördercheck anfordern
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Wir prüfen Ihre Situation und klären alle Fördermöglichkeiten – kostenlos und unverbindlich.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakt" className="btn-primary">
              Fördercheck anfordern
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
