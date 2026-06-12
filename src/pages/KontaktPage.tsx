import SEO from '../components/seo/SEO';
import Breadcrumb from '../components/common/Breadcrumb';
import ContactForm from '../components/sections/ContactForm';

export default function KontaktPage() {
  return (
    <>
      <SEO
        title="Kontakt"
        description="Kontaktieren Sie KSPH für kostenlose Beratung zu Photovoltaik, Wärmepumpen oder unseren Premium-Gewürzen. Wir sind in Römerberg, Speyer und Rhein-Pfalz-Kreis für Sie da."
        keywords="KSPH Kontakt, Energieberatung Römerberg, Photovoltaik Beratung"
        breadcrumbs={[
          { label: 'Kontakt', href: '/kontakt' },
        ]}
      />

      <div className="pt-24">
        <div className="container-custom">
          <Breadcrumb items={[{ label: 'Kontakt', href: '/kontakt' }]} />
        </div>
      </div>

      <ContactForm />
    </>
  );
}
