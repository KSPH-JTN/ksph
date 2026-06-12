import SEO from '../../components/seo/SEO';
import Breadcrumb from '../../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { Sun, Flame, ChevronRight, Check, Phone, ArrowRight, Leaf, Shield, Award } from 'lucide-react';

export default function EnergieHubPage() {
  const services = [
    {
      icon: Sun,
      title: 'Photovoltaik',
      description: 'Solaranlagen für Eigenstrom – maximale Unabhängigkeit und staatliche Förderung.',
      features: ['Anlagenplanung & Engineering', 'Premium-Komponenten', 'Speichersysteme', 'Monitoring & Service'],
      href: '/energie/photovoltaik',
      b2c: '/energie/photovoltaik/b2c',
      b2b: '/energie/photovoltaik/b2b',
    },
    {
      icon: Flame,
      title: 'Wärmepumpen',
      description: 'Effiziente Wärmesysteme für Neubau und Bestand – mit staatlicher Förderung.',
      features: ['Luft- & Erdwärmepumpen', 'Hybrid-Systeme', 'Kombisysteme', 'Effizienz-Optimierung'],
      href: '/energie/waermepumpen',
      b2c: '/energie/waermepumpen/b2c',
      b2b: '/energie/waermepumpen/b2b',
    },
  ];

  return (
    <>
      <SEO
        title="Energielösungen"
        description="KSPH bietet professionelle Energielösungen: Photovoltaik und Wärmepumpen für Privat- und Geschäftskunden in Römerberg, Speyer und Rhein-Pfalz-Kreis. Jetzt beraten lassen!"
        keywords="Photovoltaik Römerberg, Wärmepumpen Speyer, Solaranlagen Rhein-Pfalz-Kreis, Energieberatung, Erneuerbare Energien"
        breadcrumbs={[
          { label: 'Energie', href: '/energie' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center bg-ksph-blue-dark">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=80"
            alt="Solaranlagen"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[{ label: 'Energie', href: '/energie' }]} />
          <div className="max-w-3xl mt-8">
            <h1 className="text-white mb-6">
              Energielösungen für Ihre Zukunft
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Photovoltaik und Wärmepumpen für Privat- und Geschäftskunden. Professionelle Planung, Installation und Service aus einer Hand.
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

      {/* Services */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Unsere Leistungen</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Photovoltaik & Wärmepumpen
            </h2>
            <p className="text-ksph-text-secondary max-w-2xl mx-auto">
              Vom ersten Beratungsgespräch bis zur Inbetriebnahme – wir begleiten Sie auf dem Weg zur Energieunabhängigkeit.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.href} className="card p-8">
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-ksph-accent/10 flex items-center justify-center flex-shrink-0">
                    <service.icon className="w-8 h-8 text-ksph-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-ksph-blue-dark text-2xl mb-3">
                      {service.title}
                    </h3>
                    <p className="text-ksph-text-secondary mb-4">{service.description}</p>
                    <ul className="grid grid-cols-2 gap-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link to={service.b2c} className="btn-outline text-sm py-2 px-4">Für Privat</Link>
                      <Link to={service.b2b} className="btn-outline text-sm py-2 px-4">Für Unternehmen</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">Vorteile</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Warum KSPH für Ihre Energielösung?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Shield className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-ksph-blue-dark mb-1">Deutsche Qualität</h4>
                    <p className="text-ksph-text-secondary text-sm">Engineering made in Germany mit Premium-Komponenten.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Award className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-ksph-blue-dark mb-1">15+ Jahre Erfahrung</h4>
                    <p className="text-ksph-text-secondary text-sm">Kompetenz aus Hunderten realisierten Projekten.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Leaf className="w-8 h-8 text-ksph-accent flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-ksph-blue-dark mb-1">Nachhaltigkeit</h4>
                    <p className="text-ksph-text-secondary text-sm">Fördermittelberatung und ökologisch sinnvolle Lösungen.</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1508514705964-fa8890344ed1?auto=format&fit=crop&w=800&q=80"
                alt="Solaranlage Installation"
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
            Jetzt kostenlose Beratung anfragen
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Wir analysieren Ihr Projekt und erstellen ein individuelles Angebot – unverbindlich und kostenlos.
          </p>
          <Link to="/kontakt" className="btn-white">
            Beratung anfragen
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
