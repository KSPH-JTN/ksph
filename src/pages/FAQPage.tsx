import { useState } from 'react';
import SEO from '../components/seo/SEO';
import Breadcrumb from '../components/common/Breadcrumb';
import { ChevronRight } from 'lucide-react';

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  const faqData = {
    photovoltaik: [
      {
        question: 'Was kostet eine Photovoltaikanlage für mein Einfamilienhaus?',
        answer: 'Die Kosten hängen von der Anlagengröße, dem gewählten Speicher und der Installation ab. Für ein typisches Einfamilienhaus mit 8-10 kWp rechnen Sie mit ca. 15.000-24.000 € inkl. Speicher. Mit staatlicher Förderung reduziert sich dies deutlich. Wir erstellen gerne ein individuelles Angebot.',
      },
      {
        question: 'Lohnt sich Photovoltaik in Deutschland?',
        answer: 'Definitiv! Bei steigenden Strompreisen und guter Einspeisevergütung amortisiert sich eine moderne Anlage in 8-12 Jahren. Danach genießen Sie nahezu kostenlosen Strom für Jahrzehnte. Die staatliche Förderung verbessert die Wirtschaftlichkeit zusätzlich.',
      },
      {
        question: 'Wie lange dauert die Installation einer Solaranlage?',
        answer: 'Die Montage einer typischen Hausanlage dauert 1-3 Tage. Die Planung und Einreichung beim Netzbetreiber benötigt etwa 2-4 Wochen vorher. Nach der Installation erfolgt die Inbetriebnahme innerhalb weniger Tage.',
      },
      {
        question: 'Welche Förderung gibt es für Photovoltaik?',
        answer: 'Es gibt verschiedene Bunds- und Landesförderungen. Die KfW fördert Speichersysteme mit günstigen Darlehen und Tilgungszuschüssen. Das Bundesamt für Wirtschaft und Ausfuhrkontrolle (BAFA) gewährt Zuschüsse für Neuanlagen. Viele Bundesländer bieten zudem eigene Förderprogramme. Wir beraten Sie umfassend zu allen verfügbaren Förderungen.',
      },
      {
        question: 'Wer installiert Photovoltaikanlagen in Römerberg?',
        answer: 'KSPH ist Ihr lokaler Partner für Photovoltaikanlagen in Römerberg und Umgebung. Wir bieten professionelle Beratung, Planung und Installation aus einer Hand. Als ortsansässiges Unternehmen kennen wir die lokalen Gegebenheiten und können schnell reagieren.',
      },
      {
        question: 'Wie viel Eigenverbrauch ist möglich?',
        answer: 'Der Eigenverbrauch hängt von Ihrem Stromverbrauchsprofil und der Anlagengröße ab. Mit einem Speicher erreichen typische Haushalte 60-70% Eigenverbrauch. Das bedeutet, Sie beziehen nur noch 30-40% Ihres Stroms aus dem Netz.',
      },
    ],
    waermepumpen: [
      {
        question: 'Was kostet eine Wärmepumpe für mein Haus?',
        answer: 'Abhängig von Größe, Typ und Bestand rechnen Sie mit 25.000-40.000 € inkl. Installation. Mit staatlicher Förderung (bis 70%!) reduziert sich dies massiv. Wir prüfen Ihre Situation und erstellen ein individuelles Angebot.',
      },
      {
        question: 'Lohnt sich eine Wärmepumpe im Altbau?',
        answer: 'Absolut! Moderne Wärmepumpen arbeiten auch bei niedrigen Vorlauftemperaturen effizient. Besonders in Kombination mit einer Hybrid-Lösung oder einer Hochtemperatur-Wärmepumpe ist der Altbau ideal geeignet. Die Förderung für Bestandsgebäude ist außerdem besonders attraktiv.',
      },
      {
        question: 'Welche Wärmepumpe eignet sich für Altbauten?',
        answer: 'Für Altbauten eignen sich Hochtemperatur-Wärmepumpen oder Hybrid-Systeme. Die Entscheidung hängt von der Dämmung, den Heizkörpern und dem Budget ab. Wir analysieren Ihr Gebäude und empfehlen die optimale Lösung.',
      },
      {
        question: 'Gibt es Wärmepumpen-Förderung in Rhein-Pfalz-Kreis?',
        answer: 'Ja! Die Bundesförderung (BEG) ist bundesweit verfügbar und kann bis zu 70% der Kosten abdecken. Zusätzlich gibt es teilweise regionale Förderprogramme des Landes Rheinland-Pfalz. Wir prüfen alle Fördermöglichkeiten für Sie.',
      },
      {
        question: 'Wie hoch ist die Förderung für Wärmepumpen?',
        answer: 'Bis zu 70% sind möglich durch die BEG-Förderung für Gebäude im Bestand. Das beinhaltet Basisförderung und Klima-Geschwindigkeits-Bonus. Zusätzlich gibt es zinsgünstige KfW-Darlehen. Die genaue Höhe hängt von Ihrer Situation ab.',
      },
    ],
    gewuerze: [
      {
        question: 'Woher stammt Ihre Vanille?',
        answer: 'Wir importieren Bourbon-Vanille direkt von ausgewählten Kooperativen in Madagaskar. Alle Vanilleschoten durchlaufen eine strenge Qualitätsprüfung. Vollständige Herkunftsnachweise und Zertifikate sind auf Anfrage verfügbar.',
      },
      {
        question: 'Liefern Sie an Unternehmen?',
        answer: 'Ja! Wir belieben Gastronomie, Patisserie, Lebensmittelhersteller und andere Gewerbetreibende. Großgebinde, Private Label und Bio-Zertifizierung sind möglich. kontaktieren Sie uns für ein individuelles Angebot.',
      },
      {
        question: 'Wie bestelle ich Vanille oder Pfeffer?',
        answer: 'Für Privat- und Geschäftskunden: Kontaktieren Sie uns über das Formular oder telefonisch. Wir besprechen Ihre Bedürfnisse und erstellen ein Angebot. Nach Bestätigung erfolgt die Lieferung innerhalb weniger Tage.',
      },
      {
        question: 'Was ist der Unterschied zwischen Tellichery und normalem Pfeffer?',
        answer: 'Tellichery Pfeffer aus Kerala, Indien, gilt als der weltweit beste schwarze Pfeffer. Die Körner sind größer, enthalten mehr ätherische Öle und haben ein komplexes, fruchtiges Aroma. Normale Pfeffersorten sind oft weniger aromatisch.',
      },
    ],
    allgemein: [
      {
        question: 'Wie kann ich KSPH kontaktieren?',
        answer: 'Sie erreichen uns telefonisch unter +49 (0) 000 000 000, per E-Mail an info@ksph.eu oder über unser Kontaktformular auf der Website. Für eine kostenlose Beratung vereinbaren wir gerne einen Termin.',
      },
      {
        question: 'In welchen Regionen ist KSPH tätig?',
        answer: 'Unser Hauptsitz ist in Römerberg. Wir sind im gesamten Rhein-Pfalz-Kreis, in Speyer, Mannheim, Heidelberg und der Pfalz aktiv. Für größere Projekte sind wir auch überregional tätig.',
      },
      {
        question: 'Bieten Sie kostenlose Beratung an?',
        answer: 'Ja, die Erstberatung für Energieprojekte ist kostenlos und unverbindlich. Wir kommen zu Ihnen, analysieren Ihre Situation und erstellen ein individuelles Angebot.',
      },
    ],
  };

  const categories = [
    { key: 'all', label: 'Alle Fragen' },
    { key: 'photovoltaik', label: 'Photovoltaik' },
    { key: 'waermepumpen', label: 'Wärmepumpen' },
    { key: 'gewuerze', label: 'Gewürze' },
    { key: 'allgemein', label: 'Allgemein' },
  ];

  const getFilteredFAQ = () => {
    if (activeCategory === 'all') {
      return Object.entries(faqData).flatMap(([cat, items]) =>
        items.map(item => ({ ...item, category: cat }))
      );
    }
    return faqData[activeCategory as keyof typeof faqData].map(item => ({
      ...item,
      category: activeCategory,
    }));
  };

  const categoryNames: Record<string, string> = {
    photovoltaik: 'Photovoltaik',
    waermepumpen: 'Wärmepumpen',
    gewuerze: 'Gewürze',
    allgemein: 'Allgemein',
  };

  return (
    <>
      <SEO
        title="FAQ - Häufige Fragen"
        description="Häufige Fragen zu Photovoltaik, Wärmepumpen, Vanille und Pfeffer. Antworten auf die wichtigsten Fragen für Kunden in Römerberg, Speyer und Rhein-Pfalz-Kreis."
        keywords="FAQ Photovoltaik, FAQ Wärmepumpe, KSPH Fragen"
        breadcrumbs={[
          { label: 'FAQ', href: '/faq' },
        ]}
      />

      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-center bg-ksph-blue-dark">
        <div className="container-custom relative z-10 pt-24">
          <Breadcrumb items={[{ label: 'FAQ', href: '/faq' }]} />
          <div className="max-w-3xl mt-8">
            <h1 className="text-white mb-6">
              Häufige Fragen
            </h1>
            <p className="text-xl text-gray-300">
              Antworten auf die wichtigsten Fragen rund um unsere Leistungen.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b border-ksph-gray-200">
        <div className="container-custom py-6">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeCategory === cat.key
                    ? 'bg-ksph-accent text-white'
                    : 'bg-ksph-gray-100 text-gray-700 hover:bg-ksph-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto space-y-4">
            {getFilteredFAQ().map((item, index) => (
              <details
                key={`${item.category}-${index}`}
                className="card p-6 group"
                open={index === 0}
              >
                <summary className="flex justify-between items-center cursor-pointer list-none font-semibold text-ksph-blue-dark">
                  <span className="pr-4">{item.question}</span>
                  <ChevronRight className="w-5 h-5 text-ksph-accent flex-shrink-0 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="mt-4">
                  {activeCategory === 'all' && (
                    <span className="inline-block px-2 py-1 bg-ksph-accent/10 text-ksph-accent text-xs rounded mb-3">
                      {categoryNames[item.category]}
                    </span>
                  )}
                  <p className="text-ksph-text-secondary">{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
