import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be9165c98215?auto=format&fit=crop&w=2000&q=80"
          alt="Moderne Haus mit Solaranlagen"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="hero-overlay"></div>
      </div>

      {/* Content */}
      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-2 bg-ksph-accent/20 text-ksph-accent-gold rounded-full text-sm font-medium mb-6">
              Ihr Partner für Energie & Handel
            </span>
            <h1 className="text-white mb-6 leading-tight">
              Energie- und Handelslösungen für Privat- und Geschäftskunden
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl">
              Photovoltaik, Wärmepumpen, Vanille und Pfeffer – alles aus einer Hand.
              Professionelle Beratung und Umsetzung made in Germany.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/kontakt" className="btn-primary">
                Beratung anfragen
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a href="#services" className="btn-outline-white">
                Mehr erfahren
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-ksph-blue-dark/90 backdrop-blur-sm">
        <div className="container-custom py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <p className="text-3xl font-heading font-bold text-white">500+</p>
              <p className="text-gray-400 text-sm">Projekte</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-heading font-bold text-white">15+</p>
              <p className="text-gray-400 text-sm">Jahre Erfahrung</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-heading font-bold text-white">50+</p>
              <p className="text-gray-400 text-sm">Mitarbeiter</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-heading font-bold text-white">12</p>
              <p className="text-gray-400 text-sm">Länder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
