import SEO from '../components/seo/SEO';
import Breadcrumb from '../components/common/Breadcrumb';

export default function DatenschutzPage() {
  return (
    <>
      <SEO
        title="Datenschutz"
        description="Datenschutzerklärung der KSPH. Informationen zur Verarbeitung Ihrer personenbezogenen Daten nach DSGVO."
        breadcrumbs={[
          { label: 'Datenschutz', href: '/datenschutz' },
        ]}
      />

      <div className="pt-24">
        <div className="container-custom">
          <Breadcrumb items={[{ label: 'Datenschutz', href: '/datenschutz' }]} />
        </div>
      </div>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="text-ksph-blue-dark mb-8">Datenschutzerklärung</h1>

            <div className="prose prose-lg max-w-none text-ksph-text-secondary">
              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">1. Datenschutz auf einen Blick</h2>

              <h3 className="text-xl font-semibold text-ksph-blue-dark mt-6 mb-3">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>

              <h3 className="text-xl font-semibold text-ksph-blue-dark mt-6 mb-3">Datenerfassung auf dieser Website</h3>
              <p>
                <strong>Wer ist Verantwortlicher für die Datenerfassung auf dieser Website?</strong><br />
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
              </p>

              <p className="mt-4">
                <strong>Wie erfassen wir Ihre Daten?</strong><br />
                Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
              </p>
              <p className="mt-2">
                Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
              </p>

              <p className="mt-4">
                <strong>Wofür nutzen wir Ihre Daten?</strong><br />
                Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden, sofern Sie hierfür Ihre Einwilligung erteilt haben.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">2. Hosting</h2>
              <p>
                Webhosting durch externen Anbieter. Diese Website wird bei einem externen Dienstleister gehostet (Hoster). Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf dessen Servern gespeichert.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">3. Allgemeine Hinweise und Pflichtinformationen</h2>

              <h3 className="text-xl font-semibold text-ksph-blue-dark mt-6 mb-3">Datenschutz</h3>
              <p>
                Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
              </p>

              <h3 className="text-xl font-semibold text-ksph-blue-dark mt-6 mb-3">Hinweis zur verantwortlichen Stelle</h3>
              <p>
                Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:
              </p>
              <div className="bg-ksph-gray-100 p-4 rounded-lg mt-3 mb-4">
                <p>KSPH GmbH</p>
                <p>Musterstraße 1</p>
                <p>67112 Römerberg</p>
                <p>Telefon: +49 (0) 000 000 000</p>
                <p>E-Mail: datenschutz@ksph.eu</p>
              </div>

              <h3 className="text-xl font-semibold text-ksph-blue-dark mt-6 mb-3">Ihre Rechte</h3>
              <p>Sie haben im Sinne der DSGVO folgende Rechte:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Recht auf Auskunft (Art. 15 DSGVO)</li>
                <li>Recht auf Berichtigung (Art. 16 DSGVO)</li>
                <li>Recht auf Löschung (Art. 17 DSGVO)</li>
                <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
                <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Recht auf Widerruf der Einwilligung (Art. 7 Abs. 3 DSGVO)</li>
                <li>Recht auf Beschwerde (Art. 77 DSGVO)</li>
              </ul>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">4. Datenerfassung auf dieser Website</h2>

              <h3 className="text-xl font-semibold text-ksph-blue-dark mt-6 mb-3">Cookies</h3>
              <p>
                Unsere Internetseiten verwenden so weit wie möglich keine Cookies. Cookies sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden. Technisch notwendige Cookies werden nur gesetzt, wenn dies für den Betrieb der Website zwingend erforderlich ist.
              </p>
              <p className="mt-2">
                <strong>Hinweis:</strong> Wir verwenden derzeit keine Analyse-Cookies, Social Media Cookies oder Werbe-Cookies. Sollten wir in Zukunft solche Dienste einsetzen, werden wir dies nur mit Ihrer ausdrücklichen Einwilligung tun.
              </p>

              <h3 className="text-xl font-semibold text-ksph-blue-dark mt-6 mb-3">Kontaktformular</h3>
              <p>
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
              </p>
              <p className="mt-2">
                Diese Daten werden ausschließlich zur Beantwortung Ihrer Anfrage verwendet und nicht an Dritte weitergegeben. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO (Einwilligung) bzw. Art. 6 Abs. 1 lit. b DSGVO (Durchführung von Vertragsmaßnahmen).
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">5. Soziale Medien</h2>
              <p>
                Wir betreiben Präsenzen in sozialen Medien. Bei Besuch unserer Social-Media-Seiten verarbeiten wir Ihre Daten nur zur Kommunikation mit Ihnen und nicht zu Werbezwecken. Weitere Informationen finden Sie in den jeweiligen Datenschutzrichtlinien der Anbieter.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">6. Speicherdauer</h2>
              <p>
                Wir speichern Ihre personenbezogenen Daten nur so lange, wie dies für die Erfüllung der Zwecke erforderlich ist, für die sie erhoben wurden, oder sofern dies gesetzlich vorgesehen ist.
              </p>

              <h2 className="text-2xl font-heading font-semibold text-ksph-blue-dark mt-8 mb-4">7. Änderungen</h2>
              <p>
                Wir behalten uns vor, diese Datenschutzerklärung zu ändern, um sie an geänderte Rechtslagen oder bei Änderungen des Dienstes anzupassen. Die aktuelle Version finden Sie stets auf dieser Seite.
              </p>

              <div className="bg-ksph-gray-100 p-4 rounded-lg mt-8">
                <p className="text-sm">
                  Stand: Juni 2024<br />
                  Quelle: <a href="https://www.e-recht24.de" className="text-ksph-accent hover:underline" target="_blank" rel="noopener noreferrer">e-recht24.de</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
