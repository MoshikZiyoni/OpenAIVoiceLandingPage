import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import './CookiePopup.css';

export default function CookiePopup() {
  const [isV, setIsV] = useState(false);
  const location = useLocation();
  const lang = location.pathname.startsWith('/es') ? 'es' : location.pathname.startsWith('/en') ? 'en' : 'he';
  const isLtr = lang !== 'he';

  useEffect(() => {
    try {
      const consent = localStorage.getItem('bot10_cookie_consent');
      if (!consent) {
        let shown = false;
        const showBanner = () => {
          if (shown) return;
          shown = true;
          setIsV(true);
        };
        const timer = setTimeout(showBanner, 6500);
        const events = ['pointerdown', 'scroll', 'keydown'];
        events.forEach((ev) => window.addEventListener(ev, showBanner, { once: true, passive: true }));
        return () => {
          clearTimeout(timer);
          events.forEach((ev) => window.removeEventListener(ev, showBanner));
        };
      }
    } catch (e) {
      // localStorage may fail in strict private browsing
      setIsV(false);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem('bot10_cookie_consent', 'accepted');
    } catch (e) {}
    setIsV(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem('bot10_cookie_consent', 'declined');
    } catch (e) {}
    setIsV(false);
  };

  if (!isV) return null;

  return (
    <div className={`cookie-popup ${isV ? 'visible' : ''}`} role="dialog" aria-labelledby="cookie-title" dir={isLtr ? 'ltr' : 'rtl'}>
      <div className="cookie-popup__content">
        <p id="cookie-title">
          {lang === 'es' ? (
            <>Al continuar navegando, aceptas el uso de <b>Cookies</b> para analítica y mejorar tu experiencia. <Link to="/privacy" style={{ color: '#f9bb2b', textDecoration: 'underline' }}>Política de Privacidad</Link></>
          ) : lang === 'en' ? (
            <>By continuing to use this site, you agree to our use of <b>Cookies</b> for analytics and user experience. <Link to="/privacy" style={{ color: '#f9bb2b', textDecoration: 'underline' }}>Privacy Policy</Link></>
          ) : (
            <>המשך השימוש באתר מהווה הסכמה לשימוש בקבצי <b>Cookies</b> לשיפור חווית המשתמש וסטטיסטיקה. <Link to="/privacy" style={{ color: '#f9bb2b', textDecoration: 'underline' }}>מדיניות פרטיות</Link></>
          )}
        </p>
        <div className="cookie-popup__actions">
          <button className="cookie-popup__button cookie-popup__button--primary" onClick={handleAccept}>
            {lang === 'es' ? 'Aceptar Todas' : lang === 'en' ? 'Accept All' : 'אשר הכל'}
          </button>
          <button className="cookie-popup__button cookie-popup__button--secondary" onClick={handleDecline}>
            {lang === 'es' ? 'Solo Esenciales' : lang === 'en' ? 'Essential Only' : 'הכרחיים בלבד'}
          </button>
        </div>
      </div>
    </div>
  );
}