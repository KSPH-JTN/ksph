import SEO from '../components/seo/SEO';
import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import ContactForm from '../components/sections/ContactForm';
import { Link } from 'react-router-dom';
import { Sun, Flame, Leaf, ChevronRight, Check, Phone, ArrowRight, Quote, Shield, Award, Users, Zap } from 'lucide-react';

export default function HomePage() {
  const testimonials = [
    {
      name: 'Familie Schmidt',
      location: 'Speyer',
      text: 'Hervorragende Beratung und professionelle Installation. Unsere Solaranlage arbeitet einwandfrei.',
      project: 'Photovoltaik',
    },
    {
      name: 'Müller Bau GmbH',
      location: 'Mannheim',
      text: 'Zuverlässiger Partner für unsere Gewerbeprojekte. Absolute Empfehlung!',
      project: 'Wärmepumpe B2B',
    },
    {
      name: 'Restaurant Delizia',
      location: 'Heidelberg',
      text: 'Die Vanille-Qualität ist erstklassig. Perfekt für unsere Desserts.',
      project: 'Vanille B2B',
    },
  ];

  const features = [
    { icon: Shield, title: 'Deutsche Qualität', description: 'Engineering made in Germany' },
    { icon: Award, title: '15+ Jahre Erfahrung', description: 'Kompetenz aus Tradition' },
    { icon: Users, title: '500+ zufriedene Kunden', description: 'Referenzen auf Anfrage' },
    { icon: Zap, title: 'Alles aus einer Hand', description: 'Planung bis Service' },
  ];

  return (
    <>
      <SEO
        title="KSPH - Energie- und Handelslösungen"
        description="KSPH ist Ihr Partner für nachhaltige Energielösungen (Photovoltaik, Wärmepumpen) und Premium-Gewürze (Vanille, Pfeffer) in Römerberg, Speyer und Rhein-Pfalz-Kreis."
        keywords="Photovoltaik Römerberg, Wärmepumpen Speyer, Solaranlagen Rhein-Pfalz-Kreis, Vanille Deutschland, Pfeffer Import"
      />

      <HeroSection />

      {/* Features Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-ksph-accent/10 flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-ksph-accent" />
                </div>
                <h4 className="font-heading font-semibold text-ksph-blue-dark mb-2">{feature.title}</h4>
                <p className="text-ksph-text-secondary text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServicesSection />

      {/* About Section */}
      <section className="section section-gradient">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-white/10 text-white rounded-full text-sm font-medium mb-6">
                Über KSPH
              </span>
              <h2 className="text-white mb-6">
                Ihr Partner für Energie & Handel
              </h2>
              <p className="text-gray-300 mb-6">
                KSPH ist ein deutsches Unternehmen mit Sitz in Römerberg, das sich auf nachhaltige Energielösungen und den internationalen Handel mit Premium-Gewürzen spezialisiert hat.
              </p>
              <p className="text-gray-400 mb-8">
                Wir verbinden technische Kompetenz mit globalem Netzwerk – für Privat- und Geschäftskunden gleichermaßen. Vom ersten Beratungsgespräch bis zur langfristigen Betreuung sind wir an Ihrer Seite.
              </p>
              <Link to="/ueber-uns" className="btn-white">
                Mehr erfahren
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=800&q=80"
                alt="KSPH Team"
                className="rounded-xl shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-ksph-accent-gold rounded-xl p-6 hidden md:block">
                <p className="text-black font-heading font-bold text-3xl">15+</p>
                <p className="text-black/70 text-sm">Jahre Erfahrung</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local SEO Section */}
      <section className="section section-gray">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Lokal verwurzelt</span>
            <h2 className="text-ksph-blue-dark mb-4">
              Ihr Partner in der Region
            </h2>
            <p className="text-ksph-text-secondary max-w-2xl mx-auto">
              Von unserem Standort in Römerberg sind wir schnell vor Ort in der gesamten Pfalz und im Rhein-Neckar-Gebiet.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <MapPin className="w-10 h-10 text-ksph-accent mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-ksph-blue-dark mb-2">
                Photovoltaik in Römerberg
              </h3>
              <p className="text-ksph-text-secondary text-sm mb-4">
                Wer installiert Photovoltaikanlagen in Römerberg? KSPH bietet professionelle Solarlösungen für Privat- und Geschäftskunden vor Ort.
              </p>
              <Link to="/energie/photovoltaik" className="text-ksph-accent font-medium hover:underline">
                Mehr erfahren →
              </Link>
            </div>
            <div className="card p-8 text-center">
              <MapPin className="w-10 h-10 text-ksph-accent mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-ksph-blue-dark mb-2">
                Wärmepumpen in Speyer
              </h3>
              <p className="text-ksph-text-secondary text-sm mb-4">
                Welche Wärmepumpe eignet sich für Speyer? Wir beraten Sie zu den besten Lösungen für Neubau und Bestand.
              </p>
              <Link to="/energie/waermepumpen" className="text-ksph-accent font-medium hover:underline">
                Mehr erfahren →
              </Link>
            </div>
            <div className="card p-8 text-center">
              <MapPin className="w-10 h-10 text-ksph-accent mx-auto mb-4" />
              <h3 className="font-heading font-semibold text-ksph-blue-dark mb-2">
                Energie Rhein-Pfalz-Kreis
              </h3>
              <p className="text-ksph-text-secondary text-sm mb-4">
                Energielösungen für den gesamten Rhein-Pfalz-Kreis. Von Beratung bis Installation aus einer Hand.
              </p>
              <Link to="/energie" className="text-ksph-accent font-medium hover:underline">
                Mehr erfahren →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="badge-primary mb-4">Kundenstimmen</span>
            <h2 className="text-ksph-blue-dark">
              Was unsere Kunden sagen
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-6">
                <Quote className="w-8 h-8 text-ksph-accent/30 mb-4" />
                <p className="text-ksph-text-secondary mb-6">&quot;{testimonial.text}&quot;</p>
                <div className="flex items-center justify-between border-t border-ksph-gray-200 pt-4">
                  <div>
                    <p className="font-semibold text-ksph-blue-dark">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                  <span className="badge-secondary text-xs">{testimonial.project}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Bereit für nachhaltige Energie?
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Lassen Sie uns gemeinsam Ihre Energiezukunft gestalten. Kostenlose Beratung – unverbindlich und kompetent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/kontakt" className="btn-white">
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

      <ContactForm />
    </>
  );
}

function MapPin({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}
