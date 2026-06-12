import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Sun, Check, ChevronRight, Phone, ArrowRight, Building2, Zap, Battery, TrendingUp, Shield, BarChart3, Users, Factory, Warehouse, Store } from 'lucide-react';

export default function PhotovoltaikB2BPage() {
  const industrySolutions = [
    {
      icon: Factory,
      title: 'Produktion & Industrie',
      description: 'Großanlagen für energieintensive Produktion.',
      features: ['MW-Anlagen möglich', 'Lastganganalyse', 'Eigenverbrauchsoptimierung'],
    },
    {
      icon: Warehouse,
      title: 'Lager & Logistik',
      description: 'Großflächige Dächer optimal nutzen.',
      features: ['Hallendächer', 'Freiflächenanlagen', 'E-Mobilität Flotte'],
    },
    {
      icon: Store,
      title: 'Handel & Büro',
      description: 'Verbrauchsorientierte Lösungen.',
      features: ['Bedarfsanalyse', 'Energiemanagement', 'Nachhaltigkeitsberichte'],
    },
  ];

  const benefits = [
    { value: '50%', label: 'Stromkosten sparen' },
    { value: '25 J', label: 'Lebensdauer Module' },
    { value: 'CO₂', label: 'Neutral produzieren' },
    { value: '100%', label: 'Aus einer Hand' },
  ];

  return (
    <>
      <SEO
        title="Photovoltaik für Unternehmen"
        description="Photovoltaikanlagen für Unternehmen in Römerberg, Speyer und Rhein-Pfalz-Kreis. Industrieanlagen, Energiespeicher und Energiemanagement. Jetzt beraten lassen!"
        keywords="Photovoltaik Gewerbe, Solaranlagen Industrie, PV Anlage Unternehmen Rhein-Pfalz-Kreis, Photovoltaik B2B, Solaranlage Firmendach"
        breadcrumbs={[
          { label: 'Energie', href: '/energie' },
          { label: 'Photovoltaik', href: '/energie/photovoltaik' },
          { label: 'Für Unternehmen', href: '/energie/photovoltaik/b2b' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
            alt="Gewerbeimmobilie mit Solaranlage"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Energie', href: '/energie' },
            { label: 'Photovoltaik', href: '/energie/photovoltaik' },
            { label: 'Für Unternehmen', href: '/energie/photovoltaik/b2b' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Building2 className="w-4 h-4 mr-2" />
              Für Unternehmen
            </span>
            <h1 className="text-white mb-6">
              Photovoltaik für Ihr Unternehmen
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Industrielle Solarkraftwerke für energieintensive Unternehmen. Technische Planung, Förderberatung und professionelle Realisierung.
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

      {/* Stats */}
      <section className="bg-ksph-blue-dark py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-heading font-bold text-ksph-accent-gold mb-2">
                  {benefit.value}
                </p>
                <p className="text-gray-400">{benefit.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Branchenlösungen</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Maßgeschneidert für Ihre Branche
            </h2>
            <p className="text-ksph-text-secondary max-w-2xl mx-auto">
              Jede Branche hat eigene Anforderungen – wir entwickeln die passende Energielösung.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {industrySolutions.map((solution, index) => (
              <div key={index} className="card p-8">
                <div className="w-14 h-14 rounded-xl bg-ksph-accent/10 flex items-center justify-center mb-6">
                  <solution.icon className="w-7 h-7 text-ksph-accent" />
                </div>
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-3">
                  {solution.title}
                </h3>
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
              <p className="text-ksph-text-secondary mb-6">
                Von der Wirtschaftlichkeitsanalyse bis zur betriebsfertigen Anlage – wir bieten Ingenieurleistung auf höchstem Niveau.
              </p>
              <ul className="space-y-4">
                {[
                  'Lastprofilanalyse und Bedarfsermittlung',
                  'Wirtschaftlichkeitsberechnung mit Förderung',
                  'Ingenieurtechnische Planung',
                  'MW-Anlagen projektieren',
                  'Eigenverbrauchsgemeinschaften',
                  'Energiemanagement-Systeme',
                  'Bilanzielle & physische Stromvermarktung',
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1559302504479-1f75edd5f0d6?auto=format&fit=crop&w=400&q=80"
                alt="Industriedach Solar"
                className="rounded-lg shadow-lg"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1508514705964-fa8890344ed1?auto=format&fit=crop&w=400&q=80"
                alt="Solarmodule Nahaufnahme"
                className="rounded-lg shadow-lg mt-8"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="section section-blue">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-6">
                Wirtschaftlichkeit
              </span>
              <h2 className="text-white mb-6">
                Sichere Investition mit Planungshorizont
              </h2>
              <p className="text-gray-300 mb-8">
                Photovoltaik ist eine der sichersten Investitionen für Unternehmen. Planbare Energiekosten über Jahrzehnte und nachhaltiges Image.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 rounded-lg p-4">
                  <p className="text-ksph-accent-gold font-bold text-3xl">8-12</p>
                  <p className="text-gray-300 text-sm">Jahre Amortisation</p>
                </div>
                <div className="bg-white/10 rounded-lg p-4">
                  <p className="text-ksph-accent-gold font-bold text-3xl">15-20%</p>
                  <p className="text-gray-300 text-sm">IGR pro Jahr</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-8 backdrop-blur-sm">
              <h3 className="text-white font-heading font-semibold text-xl mb-6">Beispielrechnung Gewerbe</h3>
              <div className="space-y-4">
                <div className="flex justify-between text-gray-300">
                  <span>Anlage 100 kWp</span>
                  <span>ca. 85.000 €</span>
                </div>
                <div className="flex justify-between text-gray-300">
                  <span>Speicher 50 kWh</span>
                  <span>ca. 25.000 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-white font-semibold">
                  <span>Gesamt</span>
                  <span>ca. 110.000 €</span>
                </div>
                <div className="flex justify-between text-green-400">
                  <span>- Förderung & Abschreibung</span>
                  <span>bis - 35.000 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-ksph-accent-gold font-bold text-lg">
                  <span>Jährliche Einsparung</span>
                  <span>ca. 12.000 €</span>
                </div>
              </div>
              <p className="text-gray-400 text-xs mt-4">*Beispielwerte, individuelles Angebot erforderlich</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-dark">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Ihr Projekt professionell planen
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Wir analysieren Ihre Situation, erstellen ein Wirtschaftlichkeitsgutachten und planen Ihre Industrieanlage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
      </section>
    </>
  );
}
