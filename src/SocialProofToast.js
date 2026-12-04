import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './SocialProofToast.css';

const NOTIFICATIONS = [
  {
    id: 1,
    badge: 'הדגמה חדשה',
    title: 'סוכנות ביטוח מהמרכז',
    detail: 'תיאמה הרגע שיחת אפיון עם Bot 10',
    time: 'לפני 3 דקות',
    iconType: 'check'
  },
  {
    id: 2,
    badge: 'חיסכון בעלויות',
    title: 'משרד עורכי דין בתל אביב',
    detail: 'סינן מעל 120 שיחות ללא מענה אנושי',
    time: 'לפני 14 דקות',
    iconType: 'trend'
  },
  {
    id: 3,
    badge: 'אוטומציה פעילה',
    title: 'מרפאת מומחים בירושלים',
    detail: 'סגרה 42 תורים אוטומטיים השבוע',
    time: 'לפני 28 דקות',
    iconType: 'calendar'
  },
  {
    id: 4,
    badge: 'הצטרפות חדשה',
    title: 'סוכנות נדל״ן מחיפה',
    detail: 'הפעילה מוקד שיחות יוצאות 24/7',
    time: 'לפני שעה',
    iconType: 'zap'
  },
  {
    id: 5,
    badge: 'ייעול מוקד',
    title: 'חברת שירותים מראשון לציון',
    detail: 'חסכה 65 שעות עבודה חודשיות במענה ללידים',
    time: 'לפני שעתיים',
    iconType: 'trend'
  }
];

const EN_NOTIFICATIONS = [
  {
    id: 1,
    badge: 'New Demo',
    title: 'Insurance Agency in New York',
    detail: 'Just booked a custom AI voice agent build',
    time: '3 mins ago',
    iconType: 'check'
  },
  {
    id: 2,
    badge: 'Cost Savings',
    title: 'Law Firm in London',
    detail: 'Screened 120+ after-hours calls with zero staff',
    time: '14 mins ago',
    iconType: 'trend'
  },
  {
    id: 3,
    badge: 'Live Automation',
    title: 'Dental Clinic in Miami',
    detail: 'Booked 42 patient appointments automatically this week',
    time: '28 mins ago',
    iconType: 'calendar'
  },
  {
    id: 4,
    badge: 'New Launch',
    title: 'Real Estate Team in Austin',
    detail: 'Activated 5-second outbound speed-to-lead calling',
    time: '1 hour ago',
    iconType: 'zap'
  },
  {
    id: 5,
    badge: 'Team Efficiency',
    title: 'Home Services Co. in Toronto',
    detail: 'Saved 65+ staff hours per month on call handling',
    time: '2 hours ago',
    iconType: 'trend'
  }
];

const ES_NOTIFICATIONS = [
  {
    id: 1,
    badge: 'Nueva Demo',
    title: 'Agencia de Seguros en Madrid',
    detail: 'Acaba de agendar la creación de su agente de voz IA',
    time: 'Hace 3 min',
    iconType: 'check'
  },
  {
    id: 2,
    badge: 'Ahorro en Costos',
    title: 'Bufete de Abogados en Miami',
    detail: 'Filtró más de 120 llamadas fuera de horario sin personal',
    time: 'Hace 14 min',
    iconType: 'trend'
  },
  {
    id: 3,
    badge: 'Automatización Activa',
    title: 'Clínica Dental en Ciudad de México',
    detail: 'Agendó 42 citas automáticas esta semana',
    time: 'Hace 28 min',
    iconType: 'calendar'
  },
  {
    id: 4,
    badge: 'Nuevo Lanzamiento',
    title: 'Inmobiliaria en Barcelona',
    detail: 'Activó llamadas salientes en 5 segundos para nuevos leads',
    time: 'Hace 1 hora',
    iconType: 'zap'
  },
  {
    id: 5,
    badge: 'Eficiencia de Equipo',
    title: 'Empresa de Servicios en Bogotá',
    detail: 'Ahorró +65 horas mensuales en atención telefónica',
    time: 'Hace 2 horas',
    iconType: 'trend'
  }
];

export default function SocialProofToast() {
  const location = useLocation();
  const lang = location.pathname.startsWith('/es') ? 'es' : location.pathname.startsWith('/en') ? 'en' : 'he';
  const isLtr = lang !== 'he';
  const notifications = lang === 'es' ? ES_NOTIFICATIONS : lang === 'en' ? EN_NOTIFICATIONS : NOTIFICATIONS;
  const [currentToast, setCurrentToast] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const currentIndexRef = useRef(0);
  const hideTimerRef = useRef(null);
  const nextTimerRef = useRef(null);

  useEffect(() => {
    // Check if dismissed in this session
    try {
      if (sessionStorage.getItem('bot10_toast_dismissed') === 'true') {
        setIsDismissed(true);
        return;
      }
    } catch (e) {}

    const showNext = () => {
      if (isDismissed) return;
      const notif = notifications[currentIndexRef.current % notifications.length];
      currentIndexRef.current += 1;
      setCurrentToast(notif);
      setIsVisible(true);

      // Hide after 6 seconds
      hideTimerRef.current = setTimeout(() => {
        setIsVisible(false);
        // Schedule next toast after 22 seconds
        nextTimerRef.current = setTimeout(showNext, 22000);
      }, 6000);
    };

    // Initial appearance after 7 seconds
    const initialTimer = setTimeout(showNext, 7000);

    return () => {
      clearTimeout(initialTimer);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
    };
  }, [isDismissed, lang, notifications]);

  const handleClose = (e) => {
    e.stopPropagation();
    setIsVisible(false);
    setIsDismissed(true);
    try {
      sessionStorage.setItem('bot10_toast_dismissed', 'true');
    } catch (e) {}
  };

  if (!currentToast || isDismissed) return null;

  return (
    <div
      className={`social-toast-container ${isVisible ? 'toast-visible' : 'toast-hidden'}`}
      dir={isLtr ? 'ltr' : 'rtl'}
      role="status"
      aria-live="polite"
    >
      <div className="social-toast-card">
        <button
          className="social-toast-close"
          onClick={handleClose}
          aria-label={lang === 'es' ? 'Cerrar notificación' : lang === 'en' ? 'Close notification' : 'סגור התראה'}
          title={lang === 'es' ? 'Cerrar' : lang === 'en' ? 'Close' : 'סגור'}
        >
          ×
        </button>

        <div className="social-toast-icon-wrap">
          <span className="social-toast-live-dot"></span>
          <div className="social-toast-icon">
            {currentToast.iconType === 'check' && '✓'}
            {currentToast.iconType === 'trend' && '📈'}
            {currentToast.iconType === 'calendar' && '📅'}
            {currentToast.iconType === 'zap' && '⚡'}
          </div>
        </div>

        <div className="social-toast-body">
          <div className="social-toast-header">
            <span className="social-toast-badge">{currentToast.badge}</span>
            <span className="social-toast-time">{currentToast.time}</span>
          </div>
          <div className="social-toast-title">{currentToast.title}</div>
          <div className="social-toast-detail">{currentToast.detail}</div>
        </div>
      </div>
    </div>
  );
}
