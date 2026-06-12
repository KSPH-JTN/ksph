import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import EnergieHubPage from './pages/energie/EnergieHubPage';
import PhotovoltaikPage from './pages/energie/PhotovoltaikPage';
import PhotovoltaikB2CPage from './pages/energie/PhotovoltaikB2CPage';
import PhotovoltaikB2BPage from './pages/energie/PhotovoltaikB2BPage';
import WaermepumpenPage from './pages/energie/WaermepumpenPage';
import WaermepumpenB2CPage from './pages/energie/WaermepumpenB2CPage';
import WaermepumpenB2BPage from './pages/energie/WaermepumpenB2BPage';
import GewuerzeHubPage from './pages/gewuerze/GewuerzeHubPage';
import VanillePage from './pages/gewuerze/VanillePage';
import VanilleB2CPage from './pages/gewuerze/VanilleB2CPage';
import VanilleB2BPage from './pages/gewuerze/VanilleB2BPage';
import PfefferPage from './pages/gewuerze/PfefferPage';
import PfefferB2CPage from './pages/gewuerze/PfefferB2CPage';
import PfefferB2BPage from './pages/gewuerze/PfefferB2BPage';
import ReferenzenPage from './pages/ReferenzenPage';
import FAQPage from './pages/FAQPage';
import UeberUnsPage from './pages/UeberUnsPage';
import KontaktPage from './pages/KontaktPage';
import ImpressumPage from './pages/ImpressumPage';
import DatenschutzPage from './pages/DatenschutzPage';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white flex flex-col">
        <ScrollToTop />
        <Navigation />
        <main className="flex-1">
          <Routes>
            {/* Main pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/referenzen" element={<ReferenzenPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/ueber-uns" element={<UeberUnsPage />} />
            <Route path="/kontakt" element={<KontaktPage />} />
            <Route path="/impressum" element={<ImpressumPage />} />
            <Route path="/datenschutz" element={<DatenschutzPage />} />

            {/* Energie section */}
            <Route path="/energie" element={<EnergieHubPage />} />
            <Route path="/energie/photovoltaik" element={<PhotovoltaikPage />} />
            <Route path="/energie/photovoltaik/b2c" element={<PhotovoltaikB2CPage />} />
            <Route path="/energie/photovoltaik/b2b" element={<PhotovoltaikB2BPage />} />
            <Route path="/energie/waermepumpen" element={<WaermepumpenPage />} />
            <Route path="/energie/waermepumpen/b2c" element={<WaermepumpenB2CPage />} />
            <Route path="/energie/waermepumpen/b2b" element={<WaermepumpenB2BPage />} />

            {/* Gewuerze section */}
            <Route path="/gewuerze" element={<GewuerzeHubPage />} />
            <Route path="/gewuerze/vanille" element={<VanillePage />} />
            <Route path="/gewuerze/vanille/b2c" element={<VanilleB2CPage />} />
            <Route path="/gewuerze/vanille/b2b" element={<VanilleB2BPage />} />
            <Route path="/gewuerze/pfeffer" element={<PfefferPage />} />
            <Route path="/gewuerze/pfeffer/b2c" element={<PfefferB2CPage />} />
            <Route path="/gewuerze/pfeffer/b2b" element={<PfefferB2BPage />} />

            {/* 404 */}
            <Route path="*" element={
              <div className="min-h-screen flex items-center justify-center bg-ksph-gray-100">
                <div className="text-center">
                  <h1 className="text-6xl font-heading font-bold text-ksph-blue-dark mb-4">404</h1>
                  <p className="text-xl text-ksph-text-secondary mb-8">Seite nicht gefunden</p>
                  <a href="/" className="btn-primary">Zur Startseite</a>
                </div>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
