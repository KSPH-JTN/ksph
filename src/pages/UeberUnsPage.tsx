import SEO from '../components/seo/SEO';
import Breadcrumb from '../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Award, Users, Zap, Check } from 'lucide-react';

export default function UeberUnsPage() {
  const values = [
    { icon: Shield, title: 'Qualität', description: 'Deutsche Ingenieurskunst und Premium-Produkte' },
    { icon: Award, title: 'Expertise', description: '15+ Jahre Erfahrung in Energie und Handel' },
    { icon: Users, title: 'Partnerschaft', description: 'Langfristige, faire Kundenbeziehungen' },
    { icon: Zap, title: 'Innovation', description: 'Zukunftsorientierte Lösungen' },
  ];

  const milestones = [
    { year: '2008', title: 'Gründung', desc: 'Start als Energieberater in Römerberg' },
    { year: '2012', title: 'Expansion', desc: 'Erweiterte Dienstleistungen, erstes Team' },
    { year: '2016', title: 'Gewürze', desc: 'Start des Direktimports für Vanille & Pfeffer' },
    { year: '2020', title: 'Wachstum', desc: '50+ Mitarbeiter, 500+ Projekte' },
    { year: 'Heute', title: 'KSPH', desc: 'Ihr Partner für Energie & Handel' },
  ];

  return (
    <>
      <SEO
        title="Über uns"
        description="KSPH – Ihr deutscher Partner für nachhaltige Energielösungen und Premium-Gewürze. 15+ Jahre Erfahrung, 500+ Projekte, 50+ Mitarbeiter. Erfahren Sie mehr über uns."
        keywords="KSPH Unternehmen, KSPH Römerberg, über uns"
        breadcrumbs={[
          { label: 'Über uns', href: '/ueber-uns' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center bg-ksph-blue-dark">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2000&q=80"
            alt="KSPH"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[{ label: 'Über uns', href: '/ueber-uns' }]} />
          <div className="max-w-3xl mt-8">
            <h1 className="text-white mb-6">
              Über KSPH
            </h1>
            <p className="text-xl text-gray-300">
              Ihr Partner für nachhaltige Energielösungen und internationalen Handel. Deutsche Qualität, globale Perspektive.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-ksph-accent/10 flex items-center justify-center">
                  <value.icon className="w-7 h-7 text-ksph-accent" />
                </div>
                <h4 className="font-heading font-semibold text-ksph-blue-dark mb-2">{value.title}</h4>
                <p className="text-ksph-text-secondary text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="badge-primary mb-4">Unsere Geschichte</span>
              <h2 className="text-ksph-blue-dark mb-6">
                Von der Idee zum Partner
              </h2>
              <p className="text-ksph-text-secondary mb-6">
                KSPH wurde 2008 in Römerberg gegründet. Was als Energieberatung begann, ist heute ein Unternehmen mit zwei Säulen: Nachhaltige Energietechnik und internationaler Premium-Handel.
              </p>
              <p className="text-ksph-text-secondary mb-6">
                Wir verbinden technische Kompetenz mit globalem Netzwerk. Ob Photovoltaik für Ihr Zuhause oder Vanille für Ihre Patisserie – wir lie Qualität aus einer Hand.
              </p>
              <ul className="space-y-3">
                {[
                  'Familiengeführtes Unternehmen',
                  'Standort Römerberg, Rhein-Pfalz-Kreis',
                  'Duo-Business: Energie & Gewürze',
                  'Für Privat- und Geschäftskunden',
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1600585154340-be9165c98215?auto=format&fit=crop&w=800&q=80"
                alt="KSPH Standort"
                className="rounded-xl shadow-lg"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Meilensteine</span>
            <h2 className="text-ksph-blue-dark">
              Unsere Entwicklung
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-5 gap-4">
              {milestones.map((milestone, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-ksph-accent flex items-center justify-center text-white font-bold">
                    {milestone.year.slice(0, 2)}
                  </div>
                  <h4 className="font-semibold text-ksph-blue-dark text-sm mb-1">{milestone.title}</h4>
                  <p className="text-xs text-ksph-text-secondary">{milestone.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Werden Sie unser Kunde
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Lassen Sie uns gemeinsam Ihr Projekt realisieren.
          </p>
          <Link to="/kontakt" className="btn-white">
            Kontakt aufnehmen
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
