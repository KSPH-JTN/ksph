import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Leaf, Check, ChevronRight, Phone, ArrowRight, Home, Building2, Globe, Award, Truck, Shield } from 'lucide-react';

export default function VanillePage() {
  const varieties = [
    {
      title: 'Bourbon-Vanille',
      origin: 'Madagaskar',
      description: 'Der Klassiker mit cremigem, süßem Aroma. Perfekt für Desserts und Gebäck.',
      flavor: 'Cremig, süß, warm',
    },
    {
      title: 'Tahiti-Vanille',
      origin: 'Tahiti',
      description: 'Edler, blumiger Charakter mit feiner Note. Für feinste Patisserie.',
      flavor: 'Blumig, fruchtig, elegant',
    },
    {
      title: 'Mexiko-Vanille',
      origin: 'Mexiko',
      description: 'Ursprungsform der Vanille. Würzig und komplex.',
      flavor: 'Würzig, komplex, intensiv',
    },
  ];

  const questions = [
    {
      question: 'Woher stammt Ihre Vanille?',
      answer: 'Wir importieren direkt von ausgewählten Kooperativen in Madagaskar. Vollständige Herkunftsnachweise und Zertifikate sind verfügbar.',
    },
    {
      question: 'Wie lagere ich Vanilleschoten richtig?',
      answer: 'Lichtgeschützt, trocken und bei Raumtemperatur. In einem gut verschlossenen Behälter bleiben die Schoten 1-2 Jahre frisch.',
    },
    {
      question: 'Was ist der Unterschied zwischen Vanille-Extrakt und Vanillezucker?',
      answer: 'Vanille-Extrakt ist konzentriert und intensiv, ideal zum Backen. Vanillezucker ist süß und dezent, perfekt für Desserts und Getränke.',
    },
  ];

  return (
    <>
      <SEO
        title="Premium Vanille"
        description="Bourbon-Vanille und Tahiti-Vanille aus Direktimport für Privatköche und Profis. Höchste Qualität, transparente Herkunft aus Madagaskar. Jetzt anfragen!"
        keywords="Vanille kaufen, Bourbon Vanille, Vanilleschoten Deutschland, Tahiti Vanille, Vanille Großhandel"
        breadcrumbs={[
          { label: 'Gewürze', href: '/gewuerze' },
          { label: 'Vanille', href: '/gewuerze/vanille' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center">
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
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-medium mb-6">
              <Leaf className="w-4 h-4 mr-2" />
              Premium Vanille
            </span>
            <h1 className="text-white mb-6">
              Vanille in Perfektion
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Bourbon-Vanille und Tahiti-Vanille aus Direktimport. Höchste Qualität für Privatköche und Profis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Anfrage senden
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <div className="flex gap-3">
                <Link to="/gewuerze/vanille/b2c" className="btn-outline-white text-sm py-3">
                  <Home className="w-4 h-4 mr-2" />
                  Privat
                </Link>
                <Link to="/gewuerze/vanille/b2b" className="btn-outline-white text-sm py-3">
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
              Vanille-Varietäten
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {varieties.map((variety, index) => (
              <div key={index} className="card p-8">
                <div className="text-green-500 text-4xl font-heading font-bold mb-2">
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

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'Ganze Schoten', desc: 'Für feinste Zubereitung' },
              { title: 'Vanille-Extrakt', desc: 'Konzentriert und intensiv' },
              { title: 'Vanille-Mark', desc: 'Pures Aroma' },
              { title: 'Vanille-Pulver', desc: 'Gemahlen, vielseitig' },
            ].map((form, index) => (
              <div key={index} className="card p-6 text-center">
                <h4 className="font-heading font-semibold text-ksph-blue-dark mb-2">{form.title}</h4>
                <p className="text-sm text-ksph-text-secondary">{form.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why KSPH */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">Warum KSPH</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Qualität vom Ursprung bis zu Ihnen
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Globe className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-ksph-blue-dark">Direktimport</h4>
                    <p className="text-sm text-ksph-text-secondary">Ohne Zwischenhändler, faire Preise für Bauern.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-ksph-blue-dark">Premium-Selektion</h4>
                    <p className="text-sm text-ksph-text-secondary">Nur bester Qualitätsgrad, sorgfältig sortiert.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Shield className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-ksph-blue-dark">Transparent</h4>
                    <p className="text-sm text-ksph-text-secondary">Volle Herkunftsnachweise verfügbar.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80"
                alt="Vanille-Details"
                className="rounded-xl shadow-lg"
                loading="lazy"
              />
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
              Häufige Fragen zur Vanille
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
            Premium-Vanille anfragen
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Sprechen Sie uns an – wir beraten Sie zu Produkten, Mengen und Preisen.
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
