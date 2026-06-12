import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Leaf, Check, ChevronRight, ArrowRight, Home, Shield, Award } from 'lucide-react';

export default function VanilleB2CPage() {
  const products = [
    {
      title: 'Bourbon-Vanilleschoten',
      description: '2er Packung Premium-Qualität',
      price: '9,90 €',
      features: ['Madagaskar-Origine', 'Handverlesen', 'Lange Haltbarkeit'],
    },
    {
      title: 'Vanille-Extrakt',
      description: '100 ml, hochkonzentriert',
      price: '14,90 €',
      features: ['Ohne Zuckerzusatz', 'Intensives Aroma', 'Einfache Dosierung'],
    },
    {
      title: 'Vanille-Geschenkset',
      description: '3 Schoten + Extrakt',
      price: '29,90 €',
      features: ['Geschenkverpackung', 'Ideal zum Verschenken', 'Sorten-Mix'],
    },
  ];

  return (
    <>
      <SEO
        title="Vanille für Privatküche"
        description="Premium Vanille für Ihre Küche: Bourbon-Vanilleschoten, Vanille-Extrakt und Geschenksets. Höchste Qualität aus Madagaskar direkt nach Hause."
        keywords="Vanilleschoten kaufen, Vanille Extrakt, Vanille für Privat"
        breadcrumbs={[
          { label: 'Gewürze', href: '/gewuerze' },
          { label: 'Vanille', href: '/gewuerze/vanille' },
          { label: 'Für Privat', href: '/gewuerze/vanille/b2c' },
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
            { label: 'Für Privat', href: '/gewuerze/vanille/b2c' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Home className="w-4 h-4 mr-2" />
              Für Privat
            </span>
            <h1 className="text-white mb-6">
              Vanille für Ihre Küche
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Premium-Vanille für passionierte Hobbyköche. Perfekt für Desserts, Gebäck und feinste Kreationen.
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Produkte</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Unsere Vanille-Produkte
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="card p-8">
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">
                  {product.title}
                </h3>
                <p className="text-ksph-text-secondary text-sm mb-4">{product.description}</p>
                <p className="text-3xl font-heading font-bold text-ksph-accent mb-4">{product.price}</p>
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <Check className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/kontakt" className="btn-primary w-full text-sm">
                  Anfragen
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">
            *Preise sind Richtwerte. Versandkosten separat.
          </p>
        </div>
      </section>

      {/* Why Premium */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">Warum Premium?</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Qualität, die Sie schmecken
              </h2>
              <p className="text-ksph-text-secondary mb-6">
                Billige Vanille enthält oft Zusätze oder minderwertige Schoten. Unsere Premium-Qualität macht den Unterschied – im Geschmack und bei der Verarbeitung.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-ksph-accent flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">100% naturreine Vanille ohne Zusätze</span>
                </li>
                <li className="flex items-start gap-3">
                  <Award className="w-5 h-5 text-ksph-accent flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Handverlesen und sorgfältig sortiert</span>
                </li>
                <li className="flex items-start gap-3">
                  <Leaf className="w-5 h-5 text-ksph-accent flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">Ausgezeichneter Vanillingehalt</span>
                </li>
              </ul>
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

      {/* CTA */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Vanille anfragen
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
