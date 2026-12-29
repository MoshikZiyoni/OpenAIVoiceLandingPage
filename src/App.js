import './App.css';
import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import VoiceBotLanding from './Main';
import AccessibilityButton from './AccessibilityButton';
import VisitorTracker from './components/VisitorTracker';

// Code-split secondary routes and non-critical modals
const Accessiblilty = lazy(() => import('./Accessibility'));
const PrivacyPolicy = lazy(() => import('./PrivacyPolicy'));
const MissedCallCalculator = lazy(() => import('./MissedCall'));
const BlogPage = lazy(() => import('./Blog'));
const EnterpriseCostCalculator = lazy(() => import('./SalarySavingsCalculator'));
const ContactForm = lazy(() => import('./Contact'));
const CookiePopup = lazy(() => import('./Cookies'));
const SocialProofToast = lazy(() => import('./SocialProofToast'));
const ExitIntentModal = lazy(() => import('./ExitIntentModal'));

// Dedicated Landing Pages
const VirtualSecretary = lazy(() => import('./pages/VirtualSecretary'));
const InsuranceFinance = lazy(() => import('./pages/InsuranceFinance'));
const RealEstate = lazy(() => import('./pages/RealEstate'));
const ClinicsLawyers = lazy(() => import('./pages/ClinicsLawyers'));
const OutboundSales = lazy(() => import('./pages/OutboundSales'));
const InternationalLanding = lazy(() => import('./pages/InternationalLanding'));

function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <Router>
          <VisitorTracker />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<VoiceBotLanding />} />
              <Route path="/virtual-secretary" element={<VirtualSecretary />} />
              <Route path="/insurance-finance" element={<InsuranceFinance />} />
              <Route path="/real-estate" element={<RealEstate />} />
              <Route path="/clinics-lawyers" element={<ClinicsLawyers />} />
              <Route path="/outbound-sales" element={<OutboundSales />} />
              <Route path="/accessibility" element={<Accessiblilty />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPage />} />
              <Route path="/roi-calculator" element={<MissedCallCalculator />} />
              <Route path="/cost-calculator" element={<EnterpriseCostCalculator />} />
              <Route path="/contactform" element={<ContactForm />} />
              <Route path="/en" element={<InternationalLanding lang="en" />} />
              <Route path="/en/*" element={<InternationalLanding lang="en" />} />
              <Route path="/es" element={<InternationalLanding lang="es" />} />
              <Route path="/es/*" element={<InternationalLanding lang="es" />} />
              {/* Catch-all fallback */}
              <Route path="*" element={<VoiceBotLanding />} />
            </Routes>
          </Suspense>
          <AccessibilityButton />
          <Suspense fallback={null}>
            <CookiePopup />
            <SocialProofToast />
            <ExitIntentModal />
          </Suspense>
        </Router>
      </div>
    </HelmetProvider>
  );
}

export default App;