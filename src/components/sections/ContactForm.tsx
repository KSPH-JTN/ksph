import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    vorname: '',
    nachname: '',
    unternehmen: '',
    email: '',
    telefon: '',
    nachricht: '',
    datenschutz: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.datenschutz) return;

    setIsSubmitting(true);
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);

    // Reset after showing success message
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        vorname: '',
        nachname: '',
        unternehmen: '',
        email: '',
        telefon: '',
        nachricht: '',
        datenschutz: false,
      });
    }, 3000);
  };

  return (
    <section className="section section-dark">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <span className="badge-primary mb-4">Kontakt</span>
            <h2 className="text-white mb-6">
              Lassen Sie uns sprechen
            </h2>
            <p className="text-gray-300 mb-8 max-w-lg">
              Haben Sie Fragen zu unseren Energielösungen oder Premium-Gewürzen?
              Wir beraten Sie gerne persönlich und unverbindlich.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-ksph-accent/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-ksph-accent" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Telefon</p>
                  <a href="tel:+49000000000" className="text-white font-medium hover:text-ksph-accent transition-colors">
                    +49 (0) 000 000 000
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-ksph-accent/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-ksph-accent" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">E-Mail</p>
                  <a href="mailto:info@ksph.eu" className="text-white font-medium hover:text-ksph-accent transition-colors">
                    info@ksph.eu
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-lg bg-ksph-accent/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-ksph-accent" />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Adresse</p>
                  <p className="text-white font-medium">
                    Musterstraße 1<br />
                    67112 Römerberg
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white/5 rounded-xl p-6 md:p-8 backdrop-blur-sm">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-white text-xl font-semibold mb-2">Vielen Dank!</h3>
                <p className="text-gray-400 text-center">
                  Ihre Nachricht wurde gesendet. Wir melden uns in Kürze bei Ihnen.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="vorname" className="block text-gray-300 text-sm mb-2">
                      Vorname *
                    </label>
                    <input
                      type="text"
                      id="vorname"
                      required
                      value={formData.vorname}
                      onChange={(e) => setFormData({ ...formData, vorname: e.target.value })}
                      className="input-dark"
                      placeholder="Max"
                    />
                  </div>
                  <div>
                    <label htmlFor="nachname" className="block text-gray-300 text-sm mb-2">
                      Nachname *
                    </label>
                    <input
                      type="text"
                      id="nachname"
                      required
                      value={formData.nachname}
                      onChange={(e) => setFormData({ ...formData, nachname: e.target.value })}
                      className="input-dark"
                      placeholder="Mustermann"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="unternehmen" className="block text-gray-300 text-sm mb-2">
                    Unternehmen
                  </label>
                  <input
                    type="text"
                    id="unternehmen"
                    value={formData.unternehmen}
                    onChange={(e) => setFormData({ ...formData, unternehmen: e.target.value })}
                    className="input-dark"
                    placeholder="Muster GmbH"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-gray-300 text-sm mb-2">
                      E-Mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="input-dark"
                      placeholder="max@beispiel.de"
                    />
                  </div>
                  <div>
                    <label htmlFor="telefon" className="block text-gray-300 text-sm mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="telefon"
                      value={formData.telefon}
                      onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                      className="input-dark"
                      placeholder="+49..."
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="nachricht" className="block text-gray-300 text-sm mb-2">
                    Nachricht *
                  </label>
                  <textarea
                    id="nachricht"
                    required
                    rows={4}
                    value={formData.nachricht}
                    onChange={(e) => setFormData({ ...formData, nachricht: e.target.value })}
                    className="input-dark resize-none"
                    placeholder="Wie können wir Ihnen helfen?"
                  />
                </div>

                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id="datenschutz"
                    required
                    checked={formData.datenschutz}
                    onChange={(e) => setFormData({ ...formData, datenschutz: e.target.checked })}
                    className="mt-1 w-4 h-4 rounded border-gray-300 focus:ring-ksph-accent"
                  />
                  <label htmlFor="datenschutz" className="text-gray-400 text-sm">
                    Ich habe die{' '}
                    <Link href="/datenschutz" className="text-ksph-accent hover:underline">
                      Datenschutzerklärung
                    </Link>{' '}
                    gelesen und akzeptiere sie. *
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!formData.datenschutz || isSubmitting}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Wird gesendet...
                    </span>
                  ) : (
                    <span className="flex items-center">
                      Nachricht senden
                      <Send className="ml-2 w-5 h-5" />
                    </span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
