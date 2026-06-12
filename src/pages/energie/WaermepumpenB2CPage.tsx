import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Flame, Check, ChevronRight, Phone, ArrowRight, Home, Shield, Wallet, Thermometer, Snowflake, Zap } from 'lucide-react';

export default function WaermepumpenB2CPage() {
  const questions = [
    {
      question: 'Was kostet eine Wärmepumpe für mein Haus?',
      answer: 'Abhängig von Größe und Typ rechnen Sie mit 25.000-40.000 € inkl. Installation. Mit staatlicher Förderung reduziert sich dies deutlich. Wir erstellen gerne ein individuelles Angebot.',
    },
    {
      question: 'Lohnt sich eine Wärmepumpe im Altbau?',
      answer: 'Absolut! Moderne Wärmepumpen arbeiten auch bei niedrigen Vorlauftemperaturen effizient. Besonders in Kombination mit einer Hybrid-Lösung ist der Altbau ideal geeignet.',
    },
    {
      question: 'Wie hoch ist die Förderung?',
      answer: 'Bis zu 70% sind möglich durch BEG-Förderung. Zusätzlich gibt es zinsgünstige KfW-Darlehen und regionale Förderprogramme. Wir beraten Sie umfassend.',
    },
    {
      question: 'Kann ich meine alte Heizung behalten?',
      answer: 'Ja, mit einer Hybrid-Lösung. Die Wärmepumpe deckt den Basislast ab, die bestehende Heizung springt bei Spitzenlast ein. Das ist besonders im Altbau sinnvoll.',
    },
  ];

  return (
    <>
      <SEO
        title="Wärmepumpen für Privat"
        description="Wärmepumpen für Ihr Zuhause in Römerberg, Speyer und Rhein-Pfalz-Kreis. Bis zu 70% Förderung, kostenlose Beratung und professionelle Installation. Jetzt Angebot anfordern!"
        keywords="Wärmepumpe Haus, Erdwärmepumpe privat, Luftwärmepumpe Einfamilienhaus, Wärmepumpe Altbau, Heizung sanieren Förderung"
        breadcrumbs={[
          { label: 'Energie', href: '/energie' },
          { label: 'Wärmepumpen', href: '/energie/waermepumpen' },
          { label: 'Für Privat', href: '/energie/waermepumpen/b2c' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be9165c98215?auto=format&fit=crop&w=2000&q=80"
            alt="Haus mit Wärmepumpe"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Energie', href: '/energie' },
            { label: 'Wärmepumpen', href: '/energie/waermepumpen' },
            { label: 'Für Privat', href: '/energie/waermepumpen/b2c' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Home className="w-4 h-4 mr-2" />
              Für Privat
            </span>
            <h1 className="text-white mb-6">
              Zukunftssicher heizen
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Wärmepumpe für Ihr Zuhause: Effizient, nachhaltig und staatlich gefördert. Wir beraten Sie zu Neubau und Sanierung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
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
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Vorteile</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Warum Wärmepumpe für Ihr Zuhause?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Wallet className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">Heizkosten senken</h3>
              <p className="text-ksph-text-secondary">Bis zu 50% geringere Betriebskosten gegenüber Gas-Öl-Heizungen.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-blue-500/10 flex items-center justify-center">
                <Shield className="w-8 h-8 text-blue-500" />
              </div>
              <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">Staatlich gefördert</h3>
              <p className="text-ksph-text-secondary">Bis zu 70% Förderung durch BEG-Programme möglich.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-amber-500/10 flex items-center justify-center">
                <Zap className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">Zukunftssicher</h3>
              <p className="text-ksph-text-secondary">Unabhängig von fossilen Brennstoffen und steigenden Preisen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Neubau vs. Bestand */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8">
              <div className="flex items-center mb-4">
                <Thermometer className="w-8 h-8 text-ksph-accent mr-3" />
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl">Neubau</h3>
              </div>
              <p className="text-ksph-text-secondary mb-6">
                Im Neubau ist die Wärmepumpe die erste Wahl. Optimale Planung ermöglicht höchste Effizienz.
              </p>
              <ul className="space-y-3">
                {[
                  'Fußbodenheizung perfekt integriert',
                  'Höchste Effizienz durch niedrige Vorlauftemperatur',
                  'Kühlung im Sommer möglich',
                  'Optimale Förderkonditionen',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-8">
              <div className="flex items-center mb-4">
                <Snowflake className="w-8 h-8 text-ksph-accent mr-3" />
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl">Bestand & Sanierung</h3>
              </div>
              <p className="text-ksph-text-secondary mb-6">
                Auch im Bestand lohnt sich die Wärmepumpe. Mit Hybrid-System oder Hochtemperatur-Wärmepumpe.
              </p>
              <ul className="space-y-3">
                {[
                  'Hybrid-System mit bestehender Heizung',
                  'Hochtemperatur-Wärmepumpen verfügbar',
                  'Heizkörper oft nutzbar',
                  'Besonders hohe Förderung',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">FAQ</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Häufige Fragen zur Wärmepumpe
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
            Jetzt Fördercheck anfordern
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Wir prüfen Ihre Situation und alle Fördermöglichkeiten – kostenlos und unverbindlich.
          </p>
          <Link to="/kontakt" className="btn-white">
            Fördercheck anfordern
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
