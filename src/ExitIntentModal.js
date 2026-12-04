import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ExitIntentModal.css';

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const lang = location.pathname.startsWith('/es') ? 'es' : location.pathname.startsWith('/en') ? 'en' : 'he';
  const isLtr = lang !== 'he';

  useEffect(() => {
    let hasShown = false;
    try {
      if (sessionStorage.getItem('bot10_exit_intent_shown') === 'true') {
        hasShown = true;
      }
    } catch (e) {}

    if (hasShown) return;

    let enableDetection = false;
    // Don't trigger during the first 8 seconds
    const delayTimer = setTimeout(() => {
      enableDetection = true;
    }, 8000);

    const handleMouseLeave = (e) => {
      if (!enableDetection) return;
      // Trigger when mouse moves out through the top of the viewport
      if (e.clientY <= 12 && !e.relatedTarget) {
        setIsOpen(true);
        enableDetection = false;
        try {
          sessionStorage.setItem('bot10_exit_intent_shown', 'true');
        } catch (err) {}
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      clearTimeout(delayTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleGoToCalculator = () => {
    setIsOpen(false);
    if (isLtr) {
      document.getElementById('roi-calculator')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/cost-calculator');
    }
  };

  const handleGoToContact = () => {
    setIsOpen(false);
    if (isLtr) {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contactform');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="exit-modal-overlay" onClick={handleClose} dir={isLtr ? 'ltr' : 'rtl'}>
      <div
        className="exit-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-modal-title"
      >
        <button
          className="exit-modal-close"
          onClick={handleClose}
          aria-label={lang === 'es' ? 'Cerrar ventana' : lang === 'en' ? 'Close modal' : 'סגור חלון'}
        >
          ×
        </button>

        <div className="exit-modal-badge">
          {lang === 'es'
            ? 'Oportunidad Exclusiva para tu Negocio'
            : lang === 'en'
            ? 'Exclusive Opportunity for Your Business'
            : 'הזדמנות בלעדית לעסק שלך'}
        </div>

        <h2 id="exit-modal-title" className="exit-modal-title">
          {lang === 'es' ? 'Espera antes de irte...' : lang === 'en' ? 'Wait before you go...' : 'רגע לפני שאתה יוצא...'}
        </h2>

        <p className="exit-modal-subtitle">
          {lang === 'es' ? (
            <>¿Sabías que <b>Bot 10</b> ahorra decenas de horas mensuales y garantiza que ningún lead se pierda?</>
          ) : lang === 'en' ? (
            <>Did you know <b>Bot 10</b> saves businesses dozens of staff hours every month and ensures zero leads slip through the cracks?</>
          ) : (
            <>האם ידעת ש-<b>Bot 10</b> חוסך לעסקים בישראל עשרות שעות עבודה בחודש ומבטיח שאף ליד לא יתפספס?</>
          )}
        </p>

        <div className="exit-modal-highlights">
          <div className="exit-highlight-item">
            <span className="exit-highlight-check">✓</span>
            <span>
              {lang === 'es'
                ? 'Atención de voz 24/7 natural y humana'
                : lang === 'en'
                ? 'Instant 24/7 natural human-like voice answering'
                : 'מענה קולי מיידי 24/7 בעברית טבעית'}
            </span>
          </div>
          <div className="exit-highlight-item">
            <span className="exit-highlight-check">✓</span>
            <span>
              {lang === 'es'
                ? 'Ahorro de hasta 70% en costos de recepción y SDR'
                : lang === 'en'
                ? 'Up to 70% savings on reception & SDR labor costs'
                : 'חיסכון ממוצע של מעל 60% מעלויות כוח אדם'}
            </span>
          </div>
          <div className="exit-highlight-item">
            <span className="exit-highlight-check">✓</span>
            <span>
              {lang === 'es'
                ? 'Sincronización total con tu CRM y calendario'
                : lang === 'en'
                ? 'Full two-way sync with your CRM & calendar'
                : 'סנכרון מלא ל-CRM וליומן הפגישות שלך'}
            </span>
          </div>
        </div>

        <div className="exit-modal-actions">
          <button
            className="exit-modal-btn exit-modal-btn-primary"
            onClick={handleGoToCalculator}
          >
            {lang === 'es'
              ? 'Calcula tu ROI Mensual →'
              : lang === 'en'
              ? 'Calculate Your Monthly ROI →'
              : <>חשב חיסכון חודשי לעסק שלך &larr;</>}
          </button>
          <button
            className="exit-modal-btn exit-modal-btn-secondary"
            onClick={handleGoToContact}
          >
            {lang === 'es'
              ? 'Agendar Demo Personalizada'
              : lang === 'en'
              ? 'Book a Free Custom Demo'
              : 'תיאום שיחת אפיון ללא התחייבות'}
          </button>
        </div>

        <button className="exit-modal-dismiss" onClick={handleClose}>
          {lang === 'es'
            ? 'No gracias, seguir navegando'
            : lang === 'en'
            ? 'No thanks, continue browsing'
            : 'לא תודה, המשך לגלוש באתר'}
        </button>
      </div>
    </div>
  );
}
