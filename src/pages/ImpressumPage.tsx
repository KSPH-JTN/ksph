import SEO from '../components/seo/SEO';
import Breadcrumb from '../components/common/Breadcrumb';

export default function ImpressumPage() {
  return (
    <>
      <SEO
        title="Impressum"
        description="Impressum der KSPH. Rechtliche Informationen, Kontaktdaten und Unternehmensangaben."
        breadcrumbs={[
          { label: 'Impressum', href: '/impressum' },
        ]}
      />

      <div className="pt-24">
        <div className="container-custom">
          <Breadcrumb items={[{ label: 'Impressum', href: '/impressum' }]} />
        </div>
      </div>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-ksph-blue-dark mb-8">Impressum</h1>

            <div className="prose prose-lg max-w-none">
              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Angaben gemäß § 5 TMG</h2>
              <div className="text-ksph-text-secondary space-y-2">
                <p className="font-semibold">KSPH GmbH</p>
                <p>Musterstraße 1</p>
                <p>67112 Römerberg</p>
                <p>Deutschland</p>
              </div>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Kontakt</h2>
              <div className="text-ksph-text-secondary space-y-2">
                <p>Telefon: +49 (0) 000 000 000</p>
                <p>E-Mail: info@ksph.eu</p>
              </div>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Geschäftsführung</h2>
              <p className="text-ksph-text-secondary">Max Mustermann</p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Registereintrag</h2>
              <div className="text-ksph-text-secondary space-y-2">
                <p>Amtsgericht Ludwigshafen</p>
                <p>Registergericht: HRB XXXXX</p>
              </div>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Umsatzsteuer-Identifikationsnummer</h2>
              <p className="text-ksph-text-secondary">USt-IdNr.: DE XXX XXX XXX</p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Berufsbezeichnung und berufsrechtliche Regelungen</h2>
              <div className="text-ksph-text-secondary space-y-2">
                <p>Berufsbezeichnung: Energieberater</p>
                <p>Zuständige Kammer: Industrie- und Handelskammer Pfalz</p>
              </div>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV</h2>
              <p className="text-ksph-text-secondary">Max Mustermann, Adresse wie oben</p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Streitschlichtung</h2>
              <p className="text-ksph-text-secondary">
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:
                <a href="https://ec.europa.eu/consumers/odr" className="text-ksph-accent hover:underline ml-1" target="_blank" rel="noopener noreferrer">
                  https://ec.europa.eu/consumers/odr
                </a>
              </p>
              <p className="text-ksph-text-secondary mt-2">
                Unsere E-Mail-Adresse finden Sie oben im Impressum.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Verbraucherstreitbeilegung/Universalschlichtungsstelle</h2>
              <p className="text-ksph-text-secondary">
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Haftung für Inhalte</h2>
              <p className="text-ksph-text-secondary">
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
              <p className="text-ksph-text-secondary mt-2">
                Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Haftung für Links</h2>
              <p className="text-ksph-text-secondary">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">Urheberrecht</h2>
              <p className="text-ksph-text-secondary">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
