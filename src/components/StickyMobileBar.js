import React from 'react';
import { PhoneCall, Phone } from 'lucide-react';

export default function StickyMobileBar({ onOpenModal }) {
  const whatsappUrl = `https://wa.me/972526134734?text=${encodeURIComponent(
    'הגעתי מאתר של בוט 10 אשמח לשמוע פרטים נוספים'
  )}`;

  return (
    <aside className="sticky-mobile-bar" aria-label="סרגל פעולות מהיר למובייל">
      <div className="sticky-mobile-bar-inner">
        <a
          href="#try-bot-live"
          className="sticky-cta-bot"
          aria-label="דברו עם הבוט עכשיו"
        >
          <Phone size={16} />
          <span>דברו עם הבוט</span>
        </a>

        <button
          type="button"
          className="sticky-cta-main"
          onClick={onOpenModal}
          aria-label="תיאום שיחת הדגמה לעסק"
        >
          <PhoneCall size={16} className="sticky-phone-icon" />
          <span>תיאום הדגמה</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-cta-whatsapp"
          aria-label="פנייה בוואטסאפ לבוט 10"
        >
          <svg viewBox="0 0 32 32" width="19" height="19" fill="currentColor" aria-hidden="true" className="sticky-wa-icon">
            <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.55 1.74 6.53L3.1 29l6.65-1.74A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm7.54 18.37c-.32.9-1.84 1.72-2.55 1.83-.66.1-1.5.14-2.42-.15-.56-.18-1.28-.42-2.2-.82-3.87-1.67-6.4-5.58-6.6-5.84-.2-.26-1.58-2.1-1.58-4.01 0-1.91 1-2.85 1.36-3.24.36-.39.78-.49 1.04-.49.26 0 .52 0 .75.01.24.01.56-.09.88.67.32.78 1.1 2.7 1.2 2.9.1.2.16.43.03.69-.13.26-.2.42-.39.65-.2.23-.41.51-.59.68-.2.2-.4.41-.17.8.23.39 1.02 1.68 2.19 2.72 1.51 1.34 2.78 1.76 3.17 1.95.39.2.62.17.85-.1.23-.26.98-1.14 1.24-1.53.26-.39.52-.33.88-.2.36.13 2.28 1.07 2.67 1.27.39.2.65.29.75.46.1.17.1.97-.22 1.87z" />
          </svg>
          <span className="sticky-wa-label">וואטסאפ</span>
        </a>
      </div>
    </aside>
  );
}
