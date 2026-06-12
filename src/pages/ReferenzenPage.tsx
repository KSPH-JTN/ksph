import { useState, useEffect } from 'react';
import SEO from '../components/seo/SEO';
import Breadcrumb from '../components/common/Breadcrumb';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MapPin } from 'lucide-react';

export default function ReferenzenPage() {
  const [filter, setFilter] = useState<string>('all');

  const projects = [
    {
      id: 1,
      title: 'Villa München',
      category: 'photovoltaik',
      location: 'München',
      description: '12 kWp Anlage mit Speicher auf Einfamilienhaus',
      image: 'photo-1600596542815-ff0b0e645c1c',
    },
    {
      id: 2,
      title: 'Gewerbebau Hamburg',
      category: 'waermepumpen',
      location: 'Hamburg',
      description: 'Geothermie und Wärmepumpe für Bürogebäude',
      image: 'photo-1486406146926-c627a92ad1ab',
    },
    {
      id: 3,
      title: 'Einfamilienhaus Speyer',
      category: 'photovoltaik',
      location: 'Speyer',
      description: 'PV + Speicher + Wallbox Komplettpaket',
      image: 'photo-1600585154340-be9165c98215',
    },
    {
      id: 4,
      title: 'Patisserie Heidelberg',
      category: 'gewuerze',
      location: 'Heidelberg',
      description: 'Vanille-Lieferung für Premium-Desserts',
      image: 'photo-1612445062892-0710670e6c68',
    },
    {
      id: 5,
      title: 'Mehrfamilienhaus Mannheim',
      category: 'waermepumpen',
      location: 'Mannheim',
      description: 'Nahwärmesystem für 12 Wohneinheiten',
      image: 'photo-1558618666-fcd25c85cd64',
    },
    {
      id: 6,
      title: 'Hotel Römerberg',
      category: 'photovoltaik',
      location: 'Römerberg',
      description: 'Großanlage auf Hotelgebäude',
      image: 'photo-1508514705964-fa8890344ed1',
    },
  ];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  const categoryLabels: Record<string, string> = {
    photovoltaik: 'Photovoltaik',
    waermepumpen: 'Wärmepumpen',
    gewuerze: 'Gewürze',
  };

  return (
    <>
      <SEO
        title="Referenzen"
        description="KSPH Referenzen: Über 500 realisierte Projekte im Bereich Photovoltaik, Wärmepumpen und Premium-Gewürze. Sehen Sie sich unsere abgeschlossenen Arbeiten an."
        keywords="KSPH Referenzen, Photovoltaik Projekte, Wärmepumpe Installationen"
        breadcrumbs={[
          { label: 'Referenzen', href: '/referenzen' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center bg-ksph-blue-dark">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2000&q=80"
            alt="Referenzen"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[{ label: 'Referenzen', href: '/referenzen' }]} />
          <div className="max-w-3xl mt-8">
            <h1 className="text-white mb-6">
              Unsere Referenzen
            </h1>
            <p className="text-xl text-gray-300">
              Einblick in realisierte Projekte für Privat- und Geschäftskunden.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-ksph-gray-200">
        <div className="container-custom py-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all' ? 'bg-ksph-accent text-white' : 'bg-ksph-gray-100 text-gray-700 hover:bg-ksph-gray-200'
              }`}
            >
              Alle
            </button>
            {Object.entries(categoryLabels).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === key ? 'bg-ksph-accent text-white' : 'bg-ksph-gray-100 text-gray-700 hover:bg-ksph-gray-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="card overflow-hidden group"
              >
                <div className="relative">
                  <img
                    src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=600&q=80`}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-ksph-accent/90 text-white text-xs rounded-full mb-2">
                      {categoryLabels[project.category]}
                    </span>
                    <h3 className="text-white text-xl font-heading font-semibold">{project.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-ksph-text-secondary text-sm mb-3">
                    <MapPin className="w-4 h-4 mr-1" />
                    {project.location}
                  </div>
                  <p className="text-ksph-text-secondary">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-blue">
        <div className="container-custom text-center">
          <h2 className="text-white mb-6">
            Ihr Projekt realisieren
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Lassen Sie uns gemeinsam Ihr Projekt planen.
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
