import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import './AccessibilityButton.css';

export default function AccessibilityButton() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const lang = location.pathname.startsWith('/es') ? 'es' : location.pathname.startsWith('/en') ? 'en' : 'he';
  const isLtr = lang !== 'he';

  const toggleFontSize = () => {
    document.body.classList.toggle('accessibility-font-size');
  };

  const toggleContrast = () => {
    document.body.classList.toggle('accessibility-contrast');
  };

  const toggleLinks = () => {
    document.body.classList.toggle('accessibility-links');
  };

  return (
    <div className="accessibility-container">
      <button
        className="accessibility-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle accessibility options"
      >
        ♿
      </button>
      {open && (
        <div className="accessibility-menu" dir={isLtr ? 'ltr' : 'rtl'}>
          <button onClick={toggleFontSize}>
            {lang === 'es' ? 'Aumentar texto' : lang === 'en' ? 'Increase Text' : 'הגדלת טקסט'}
          </button>
          <button onClick={toggleContrast}>
            {lang === 'es' ? 'Alto contraste' : lang === 'en' ? 'High Contrast' : 'ניגודיות גבוהה'}
          </button>
          <button onClick={toggleLinks}>
            {lang === 'es' ? 'Resaltar enlaces' : lang === 'en' ? 'Highlight Links' : 'הדגשת קישורים'}
          </button>
        </div>
      )}
    </div>
  );
}
