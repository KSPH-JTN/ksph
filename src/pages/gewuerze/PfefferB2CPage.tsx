import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { FlameIcon, Check, ArrowRight, Home } from 'lucide-react';

export default function PfefferB2CPage() {
  const products = [
    {
      title: 'Tellichery Pfeffer',
      description: '100g ganze Körner, Premium-Qualität',
      price: '8,90 €',
      features: ['Kerala, Indien', 'Handverlesen', 'Für Pfeffermühlen'],
    },
    {
      title: 'Kampot Pfeffer',
      description: '80g ganze Körner, geschützte Herkunft',
      price: '12,90 €',
      features: ['Kambodscha', 'Gourmet-Qualität', 'Blumiges Aroma'],
    },
    {
      title: 'Pfeffer-Mix Set',
      description: 'Schwarz, Weiß, Grün je 50g',
      price: '19,90 €',
      features: ['3 Sorten', 'Vielseitig', 'Geschenkbox'],
    },
  ];

  return (
    <>
      <SEO
        title="Pfeffer für Privatküche"
        description="Premium Pfeffer für Ihre Küche: Tellichery, Kampot und mehr. Ganze Pfefferkörner und gemahlen in bester Qualität."
        keywords="Pfeffer kaufen, Tellichery Pfeffer Privat, Premium Pfeffer"
        breadcrumbs={[
          { label: 'Gewürze', href: '/gewuerze' },
          { label: 'Pfeffer', href: '/gewuerze/pfeffer' },
          { label: 'Für Privat', href: '/gewuerze/pfeffer/b2c' },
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
            { label: 'Für Privat', href: '/gewuerze/pfeffer/b2c' },
          ]} />
          <div className="max-w-3xl mt-8">
            <span className="inline-flex items-center px-4 py-2 bg-ksph-accent/20 text-ksph-accent rounded-full text-sm font-medium mb-6">
              <Home className="w-4 h-4 mr-2" />
              Für Privat
            </span>
            <h1 className="text-white mb-6">Pfeffer für Ihre Küche</h1>
            <p className="text-xl text-gray-300 mb-8">
              Premium-Pfeffer für passionierte Hobbyköche. Vom einfachen Würzen bis zur Gourmet-Küche.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Produkte</span>
            <h2 className="text-ksph-blue-dark mb-4">Unsere Pfeffer-Produkte</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="card p-8">
                <h3 className="font-heading font-semibold text-ksph-blue-dark text-xl mb-2">{product.title}</h3>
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
                <Link to="/kontakt" className="btn-primary w-full text-sm">Anfragen</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">Pfeffer anfragen</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">Sprechen Sie uns an – wir beraten Sie gerne.</p>
          <Link to="/kontakt" className="btn-white">
            Anfrage senden
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
