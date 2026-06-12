import { Link } from 'react-router-dom';
import { Sun, Flame, Leaf, ChevronRight } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: Sun,
      title: 'Photovoltaik',
      description: 'Hochleistungssolarmodule und Speicherlösungen für maximale Energieunabhängigkeit.',
      href: '/energie/photovoltaik',
      color: 'bg-amber-500/10 text-amber-500',
    },
    {
      icon: Flame,
      title: 'Wärmepumpen',
      description: 'Effiziente Heizsysteme für Neubau und Bestand mit staatlicher Förderung.',
      href: '/energie/waermepumpen',
      color: 'bg-red-500/10 text-red-500',
    },
    {
      icon: Leaf,
      title: 'Vanille & Pfeffer',
      description: 'Premium-Gewürze aus Direktimport für Privat- und Geschäftskunden.',
      href: '/gewuerze',
      color: 'bg-green-500/10 text-green-500',
    },
  ];

  return (
    <section id="services" className="section section-gray">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="badge-primary mb-4">Unsere Leistungen</span>
          <h2 className="text-ksph-blue-dark mb-4">
            Alles aus einer Hand
          </h2>
          <p className="text-ksph-text-secondary max-w-2xl mx-auto">
            Von nachhaltigen Energielösungen bis zu Premium-Gewürzen – KSPH bietet Ihnen professionelle Produkte und Services für Privat- und Geschäftskunden.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.href}
              to={service.href}
              className="card p-8 group"
            >
              <div className={`w-16 h-16 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-ksph-blue-dark mb-3">{service.title}</h3>
              <p className="text-ksph-text-secondary mb-4">{service.description}</p>
              <div className="flex items-center text-ksph-accent font-medium group-hover:translate-x-2 transition-transform">
                Mehr erfahren
                <ChevronRight className="w-5 h-5 ml-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
