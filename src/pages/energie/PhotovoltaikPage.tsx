import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Sun, Check, ChevronRight, Phone, ArrowRight, Zap, Shield, Award, Users, Battery, TrendingUp, Home, Building2 } from 'lucide-react';

export default function PhotovoltaikPage() {
  const steps = [
    { number: '01', title: 'Beratung', description: 'Kostenlose Analyse vor Ort oder digital.' },
    { number: '02', title: 'Planung', description: 'Individuelle Auslegung und Engineering.' },
    { number: '03', title: 'Installation', description: 'Professionelle Montage durch Fachkräfte.' },
    { number: '04', title: 'Inbetriebnahme', description: 'Anmeldung und Übergabe inkl. Einweisung.' },
  ];

  const benefits = [
    { icon: Zap, title: 'Stromkosten senken', description: 'Bis zu 70% Eigenverbrauch möglich' },
    { icon: Battery, title: 'Speicherlösungen', description: 'Für maximale Unabhängigkeit' },
    { icon: TrendingUp, title: 'Wertsteigerung', description: 'Immobilie wird attraktiver' },
    { icon: Shield, title: 'Staatliche Förderung', description: 'Wir beraten zu Zuschüssen' },
  ];

  return (
    <>
      <SEO
        title="Photovoltaik"
        description="Photovoltaikanlagen von KSPH: Solaranlagen für Privat- und Geschäftskunden in Römerberg, Speyer und Rhein-Pfalz-Kreis. Professionelle Planung, Installation und Service. Jetzt beraten lassen!"
        keywords="Photovoltaik Römerberg, Solaranlagen Speyer, PV Anlage Rhein-Pfalz-Kreis, Photovoltaik Installation, Solaranlage kaufen"
        breadcrumbs={[
          { label: 'Energie', href: '/energie' },
          { label: 'Photovoltaik', href: '/energie/photovoltaik' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=80"
            alt="Photovoltaikanlage"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Energie', href: '/energie' },
            { label: 'Photovoltaik', href: '/energie/photovoltaik' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-amber-500/20 text-amber-400 rounded-full text-sm font-medium mb-6">
              <Sun className="w-4 h-4 mr-2" />
              Photovoltaik
            </span>
            <h1 className="text-white mb-6">
              Solarstrom für Ihre Unabhängigkeit
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Hochleistungssolarmodule und Speicherlösungen für maximale Energieunabhängigkeit. Staatlich gefördert und professionell installiert.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Kostenloses Angebot
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <div className="flex gap-3">
                <Link to="/energie/photovoltaik/b2c" className="btn-outline-white text-sm py-3">
                  <Home className="w-4 h-4 mr-2" />
                  Privat
                </Link>
                <Link to="/energie/photovoltaik/b2b" className="btn-outline-white text-sm py-3">
                  <Building2 className="w-4 h-4 mr-2" />
                  Geschäft
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-ksph-accent/10 flex items-center justify-center">
                  <benefit.icon className="w-7 h-7 text-ksph-accent" />
                </div>
                <h4 className="font-heading font-semibold text-ksph-blue-dark mb-2">{benefit.title}</h4>
                <p className="text-ksph-text-secondary text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">Angebot</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Alles für Ihre Solaranlage
              </h2>
              <p className="text-ksph-text-secondary mb-6">
                Von der ersten Idee bis zur laufenden Anlage – wir bieten Ihnen das komplette Paket aus einer Hand.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Premium-Solarmodule führender Hersteller',
                  'Hochleistungsspeicher für Eigenverbrauch',
                  'Intelligente Wallboxen für E-Mobilität',
                  'Monitoring-Systeme für Kontrolle per App',
                  'Fachgerechte Installation und Anmeldung',
                  'Langfristiger Service und Wartung'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/kontakt" className="btn-primary">
                Angebot anfordern
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1508514705964-fa8890344ed1?auto=format&fit=crop&w=400&q=80"
                alt="Solaranlage"
                className="rounded-lg shadow-lg"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1559302504479-1f75edd5f0d6?auto=format&fit=crop&w=400&q=80"
                alt="Solarmodule"
                className="rounded-lg shadow-lg mt-8"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Prozess</span>
            <h2 className="text-ksph-blue-dark mb-4">
              In 4 Schritten zur Solaranlage
            </h2>
            <p className="text-ksph-text-secondary max-w-2xl mx-auto">
              Vom ersten Kontakt bis zur einsatzbereiten Anlage begleiten wir Sie professionell.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="text-ksph-accent/30 font-heading font-bold text-6xl mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">{step.title}</h3>
                  <p className="text-ksph-text-secondary text-sm">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 right-0 transform translate-x-1/2">
                    <ChevronRight className="w-6 h-6 text-gray-300" />
                  </div>
                )}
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
                Finanzierung & Förderung
              </span>
              <h2 className="text-white mb-6">
                Staatliche Förderung optimal nutzen
              </h2>
              <p className="text-gray-300 mb-6">
                Photovoltaik wird staatlich gefördert. Wir beraten Sie zu allen verfügbaren Zuschüssen und Finanzierungsmöglichkeiten.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Bundesförderung für effiziente Gebäude (BEG)',
                  'KfW-Förderung für Speichersysteme',
                  'Regionale Förderprogramme',
                  'Attraktive Finanzierungsmöglichkeiten'
                ].map((item, index) => (
                  <li key={index} className="flex items-center text-gray-200">
                    <Check className="w-5 h-5 text-ksph-accent-gold mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/kontakt" className="btn-white">
                Förderberatung anfragen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="bg-white/10 rounded-xl p-8 backdrop-blur-sm">
              <h3 className="text-white font-heading font-semibold text-xl mb-4">Beispielrechnung</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-300">
                  <span>Anlage 10 kWp</span>
                  <span>ca. 18.000 €</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Speicher 10 kWh</span>
                  <span>ca. 6.000 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-white font-semibold">
                  <span>Gesamt</span>
                  <span>ca. 24.000 €</span>
                </div>
                <div className="flex justify-between text-green-400">
                  <span>-Förderung (ca.)</span>
                  <span>- 3.000 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-ksph-accent-gold font-bold text-lg">
                  <span>Netto-Investition</span>
                  <span>ca. 21.000 €</span>
                </div>
              </div>
              <p className="text-gray-400 text-xs mt-4">*Beispielwerte, individuelles Angebot erforderlich</p>
            </div>
          </div>
        </div>
      </section>

      {/* B2C/B2B Split */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <Link to="/energie/photovoltaik/b2c" className="card p-8 group">
              <div className="flex items-center mb-4">
                <Home className="w-8 h-8 text-ksph-accent mr-3" />
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl">
                  Für Privat
                </h3>
              </div>
              <p className="text-ksph-text-secondary mb-6">
                Einfamilienhaus, Doppelhaus oder Reihenhaus? Wir finden die optimale Lösung für Ihr Zuhause.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Dach- und Fassadenanlagen
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Speicher für Eigenverbrauch
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Wallbox für E-Auto
                </li>
              </ul>
              <span className="text-ksph-accent font-medium group-hover:translate-x-2 inline-flex items-center transition-transform">
                Mehr erfahren <ChevronRight className="w-5 h-5 ml-1" />
              </span>
            </Link>

            <Link to="/energie/photovoltaik/b2b" className="card p-8 group">
              <div className="flex items-center mb-4">
                <Building2 className="w-8 h-8 text-ksph-accent mr-3" />
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl">
                  Für Unternehmen
                </h3>
              </div>
              <p className="text-ksph-text-secondary mb-6">
                Gewerbegebäude, Hallen oder Firmengelände? Ingenieurstechnische Planung und Großanlagen.
              </p>
              <ul className="space-y-2 mb-6">
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Großanlagen bis MW-Bereich
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Lastganganalyse & -optimierung
                </li>
                <li className="flex items-center text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Energiemanagement-Systeme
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
            Jetzt kostenlose Beratung anfragen
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Wir analysieren Ihr Dach, klären Fördermöglichkeiten und erstellen ein individuelles Angebot – völlig unverbindlich.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakt" className="btn-primary">
              Angebot anfordern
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
