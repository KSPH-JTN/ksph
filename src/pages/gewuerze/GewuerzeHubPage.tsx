import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Leaf, FlameIcon, ChevronRight, Phone, ArrowRight, Check, Globe, Award, Truck, Shield, Home, Building2 } from 'lucide-react';

export default function GewuerzeHubPage() {
  const products = [
    {
      icon: Leaf,
      title: 'Vanille',
      description: 'Premium-Bourbon-Vanille aus direktem Import. Höchste Qualität für feinste Köche.',
      features: ['Bourbon-Vanille', 'Madagaskar-Origin', 'Ganz & gemahlen', 'Bio verfügbar'],
      href: '/gewuerze/vanille',
      b2c: '/gewuerze/vanille/b2c',
      b2b: '/gewuerze/vanille/b2b',
      image: 'photo-1612445062892-0710670e6c68',
    },
    {
      icon: FlameIcon,
      title: 'Pfeffer',
      description: 'Ausgewählte Pfeffersorten aus den besten Anbaugebieten weltweit.',
      features: ['Tellichery', 'Kampot', 'Grün, Schwarz, Weiß', 'Ganz & gemahlen'],
      href: '/gewuerze/pfeffer',
      b2c: '/gewuerze/pfeffer/b2c',
      b2b: '/gewuerze/pfeffer/b2b',
      image: 'photo-1599909533681-7f8bbd7a7c8e',
    },
  ];

  const values = [
    { icon: Globe, title: 'Direktimport', description: 'Ohne Zwischenhändler' },
    { icon: Award, title: 'Premium-Qualität', description: 'Sorgfältig selektiert' },
    { icon: Truck, title: 'Verlässlich', description: 'Pünktliche Lieferung' },
    { icon: Shield, title: 'Transparent', description: 'Volle Herkunftsnachweise' },
  ];

  return (
    <>
      <SEO
        title="Premium Gewürze"
        description="KSPH Premium Gewürze: Bourbon-Vanille und ausgewählte Pfeffersorten aus Direktimport für Privat- und Geschäftskunden. Höchste Qualität, transparente Herkunft."
        keywords="Vanille kaufen, Pfeffer Premium, Bourbon Vanille Deutschland, Gewürze Großhandel, Vanille B2B"
        breadcrumbs={[
          { label: 'Gewürze', href: '/gewuerze' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center bg-ksph-blue-dark">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=2000&q=80"
            alt="Gewürze"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[
            { label: 'Gewürze', href: '/gewuerze' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-block px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-medium mb-6">
              Premium Gewürze
            </span>
            <h1 className="text-white mb-6">
              Vanille & Pfeffer aus Direktimport
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Höchste Qualität für Privatköche und Profis. Transparente Herkunft, faire Preise und verlässliche Lieferung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Anfrage senden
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

      {/* Values */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-ksph-accent/10 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-ksph-accent" />
                </div>
                <h4 className="font-heading font-semibold text-ksph-blue-dark mb-1">{value.title}</h4>
                <p className="text-ksph-text-secondary text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Sortiment</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Premium Gewürze für höchste Ansprüche
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {products.map((product) => (
              <div key={product.href} className="card overflow-hidden">
                <img
                  src={`https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&q=80`}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-ksph-accent/10 flex items-center justify-center mr-4">
                      <product.icon className="w-6 h-6 text-ksph-accent" />
                    </div>
                    <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl">
                      {product.title}
                    </h3>
                  </div>
                  <p className="text-ksph-text-secondary mb-4">{product.description}</p>
                  <ul className="grid grid-cols-2 gap-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <Check className="w-4 h-4 text-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link to={product.b2c} className="btn-outline text-sm py-2 px-4">
                      <Home className="w-4 h-4 mr-2" />
                      Für Privat
                    </Link>
                    <Link to={product.b2b} className="btn-outline text-sm py-2 px-4">
                      <Building2 className="w-4 h-4 mr-2" />
                      Für Gewerbe
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Spices Business */}
      <section className="section section-gradient">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-white/20 text-white rounded-full text-sm font-medium mb-6">
                Über unsere Gewürze
              </span>
              <h2 className="text-white mb-6">
                Qualität beginnt am Ursprung
              </h2>
              <p className="text-gray-300 mb-6">
                Wir importieren unsere Gewürze direkt von ausgewählten Bauern und Kooperativen. Ohne Zwischenhändler garantieren wir faire Preise für Produzenten und höchste Qualität für Sie.
              </p>
              <p className="text-gray-400 mb-8">
                Sowohl für Privatköche, die Wert auf beste Zutaten legen, als auch für Gastronomie und Lebensmittelhersteller – wir liefern zuverlässig und transparent.
              </p>
              <Link to="/kontakt" className="btn-white">
                Anfrage senden
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1612445062892-0710670e6c68?auto=format&fit=crop&w=400&q=80"
                alt="Vanilleschoten"
                className="rounded-lg shadow-lg"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1599909533681-7f8bbd7a7c8e?auto=format&fit=crop&w=400&q=80"
                alt="Pfefferkörner"
                className="rounded-lg shadow-lg mt-8"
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
            Interesse an Premium-Gewürzen?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Sprechen Sie uns an – wir beraten Sie gerne zu Produkten, Mengen und Preisen.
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
