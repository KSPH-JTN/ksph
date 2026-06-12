import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Sun, Check, ChevronRight, Phone, ArrowRight, Home, Zap, Battery, TrendingUp, Shield, ThermometerSun, Wallet, Lightbulb } from 'lucide-react';

export default function PhotovoltaikB2CPage() {
  const useCases = [
    {
      title: 'Einfamilienhaus',
      description: 'Optimale Nutzung der Dachfläche für maximalen Eigenverbrauch.',
      image: 'photo-1600596542815-ff0b0e645c1c',
    },
    {
      title: 'Doppelhaus / Reihenhaus',
      description: 'Gemeinsame Anlagen oder getrennte Systeme nach Absprache.',
      image: 'photo-1600585154340-be9165c98215',
    },
    {
      title: 'Garage / Carport',
      description: 'Zusätzliche Fläche nutzen und E-Mobilität integrieren.',
      image: 'photo-1558618666-fcd25c85cd64',
    },
  ];

  const questions = [
    {
      question: 'Was kostet eine Photovoltaikanlage für mein Haus?',
      answer: 'Die Kosten hängen von der Anlagengröße, dem Speicher und der Installation ab. Für ein Einfamilienhaus mit 10 kWp rechnen Sie mit ca. 18.000-24.000 € inkl. Speicher. Mit staatlicher Förderung reduziert sich dies deutlich. Wir erstellen gerne ein individuelles Angebot.',
    },
    {
      question: 'Lohnt sich Photovoltaik in Deutschland?',
      answer: 'Definitiv! Bei steigenden Strompreisen und guter Einspeisevergütung amortisiert sich eine moderne Anlage in 8-12 Jahren. Danach genießen Sie nahezu kostenlosen Strom für Jahrzehnte.',
    },
    {
      question: 'Wie lange dauert die Installation?',
      answer: 'Die Montage einer typischen Hausanlage dauert 1-3 Tage. Die Planung und Genehmigung benötigt etwa 2-4 Wochen vorher.',
    },
    {
      question: 'Welche Förderung gibt es?',
      answer: 'Es gibt verschiedene Bundes- und Landesförderungen. Die KfW fördert Speichersysteme, das Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA) gewährt Zuschüsse. Wir beraten Sie umfassend.',
    },
  ];

  return (
    <>
      <SEO
        title="Photovoltaik für Privat"
        description="Photovoltaikanlagen für Ihr Zuhause in Römerberg, Speyer und Rhein-Pfalz-Kreis. Kostenlose Beratung, staatliche Förderung und professionelle Installation. Jetzt Angebot anfordern!"
        keywords="Photovoltaik Einfamilienhaus, Solaranlage Haus Römerberg, PV Anlage privat Speyer, Solarstrom eigenheim, Photovoltaik für Hausbesitzer"
        breadcrumbs={[
          { label: 'Energie', href: '/energie' },
          { label: 'Photovoltaik', href: '/energie/photovoltaik' },
          { label: 'Für Privat', href: '/energie/photovoltaik/b2c' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ff0b0e645c1c?auto=format&fit=crop&w=2000&q=80"
            alt="Haus mit Solaranlage"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Energie', href: '/energie' },
            { label: 'Photovoltaik', href: '/energie/photovoltaik' },
            { label: 'Für Privat', href: '/energie/photovoltaik/b2c' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Home className="w-4 h-4 mr-2" />
              Für Privat
            </span>
            <h1 className="text-white mb-6">
              Solarstrom für Ihr Zuhause
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Unabhängig werden mit einer maßgeschneiderten Photovoltaikanlage. Von der Beratung bis zur Inbetriebnahme aus einer Hand.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Kostenloses Angebot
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

      {/* Benefits for Homeowners */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Vorteile</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Warum Photovoltaik für Ihr Zuhause?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Wallet className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">Stromkosten senken</h3>
              <p className="text-ksph-text-secondary">Jährlich mehrere hundert Euro sparen bei steigenden Strompreisen.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">Immobilienwert steigern</h3>
              <p className="text-ksph-text-secondary">Häuser mit Solaranlagen sind bei Käufern begehrt.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <Shield className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">Staatlich gefördert</h3>
              <p className="text-ksph-text-secondary">Attraktive Zuschüsse und Finanzierungsmöglichkeiten.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Einsatzmöglichkeiten</span>
            <h2 className="text-ksph-blue-dark">
              Für jede Immobilie die passende Lösung
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="card overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${useCase.image}?auto=format&fit=crop&w=600&q=80`}
                  alt={useCase.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">{useCase.title}</h3>
                  <p className="text-ksph-text-secondary">{useCase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">Komplettpaket</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Alles inklusive – keine versteckten Kosten
              </h2>
              <ul className="space-y-4">
                {[
                  'Kostenlose Erstberatung und Dachanalyse',
                  'Detaillierte Planung und Engineering',
                  'Premium-Solarmodule mit 25 Jahren Garantie',
                  'Hochleistungsspeicher optional',
                  'Wallbox für E-Mobilität optional',
                  'Fachgerechte Installation durch Profis',
                  'Anmeldung beim Netzbetreiber',
                  'Einweisung und Übergabe',
                  'Langfristiger Service und Wartung'
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-ksph-blue-dark rounded-xl p-8 text-white">
              <h3 className="font-heading font-semibold text-2xl mb-6">Beispielrechnung Einfamilienhaus</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Anlage 8 kWp</span>
                  <span>ca. 15.000 €</span>
                </div>
                <div className="flex justify-between">
                  <span>Speicher 10 kWh</span>
                  <span>ca. 6.000 €</span>
                </div>
                <div className="flex justify-between">
                  <span>Wallbox</span>
                  <span>ca. 1.500 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between font-semibold">
                  <span>Gesamt</span>
                  <span>ca. 22.500 €</span>
                </div>
                <div className="flex justify-between text-green-400">
                  <span>- Förderung (ca.)</span>
                  <span>- 3.000 €</span>
                </div>
                <div className="border-t border-white/20 pt-4 flex justify-between text-ksph-accent-gold font-bold">
                  <span>Ihre Investition</span>
                  <span>ca. 19.500 €</span>
                </div>
              </div>
              <p className="text-gray-400 text-xs mt-4">*Individuelles Angebot erforderlich. Förderung abhängig von Programm.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">FAQ</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Häufige Fragen zur Photovoltaik
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {questions.map((item, index) => (
              <details key={index} className="card p-6 group" open={index === 0}>
                <summary className="flex justify-between items-center cursor-pointer list-none font-semibold text-ksph-blue-dark">
                  {item.question}
                  <ChevronRight className="w-5 h-5 text-ksph-accent group-open:rotate-90 transition-transform" />
                </summary>
                <p className="mt-4 text-ksph-text-secondary">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Jetzt kostenlose Beratung anfragen
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Wir analysieren Ihr Dach, prüfen Fördermöglichkeiten und erstellen Ihr individuelles Angebot.
          </p>
          <Link to="/kontakt" className="btn-white">
            Angebot anfordern
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
