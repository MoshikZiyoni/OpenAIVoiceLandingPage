import React from 'react';
import {
  BarChart3,
  CheckCircle2,
  ArrowLeft,
  PhoneCall,
  Building2,
  Quote
} from 'lucide-react';
import newcomLogo from '../newcom_logo.webp';

const KPI_TILES = [
  {
    value: '11,000+',
    label: 'שיחות ייצור מאומתות',
    sub: 'אלפי שעות דיבור במוקדים וארגונים פעילים בישראל',
    accent: 'gold'
  },
  {
    value: '45%+',
    label: 'שיחות מחוץ לשעות המוקד',
    sub: 'ערבים וסופ״ש שנענו מיד במקום לאבד לקוחות',
    accent: 'teal'
  },
  {
    value: '100%',
    label: 'בקרת איכות ורגולציה (QA)',
    sub: 'ביקורת אוטומטית לכל שיחה — לעומת 1%–2% במוקד אנושי',
    accent: 'green'
  },
  {
    value: '₪12K–₪14K',
    label: 'עלות מעביד חודשית לנציג',
    sub: '₪150K+ בשנה למשמרת אחת — לעומת חיסכון של עשרות אחוזים עם Bot 10',
    accent: 'amber'
  }
];

const CASE_STUDIES = [
  {
    company: 'חברת תיירות וקרוזים מובילה',
    sector: 'מוקד שיחות נכנסות 24/7',
    metric: '6,000+',
    metricLabel: 'שיחות נכנסות בחצי שנה+ (מעל 99% השלמה)',
    description:
      'מעל 45% מהפניות נענו מחוץ לשעות הפעילות (ערבים וסופ״ש) ללא המתנה. הסוכן הקולי שולף מידע בזמן אמת מקטלוג טיולים חי, מתאים מסלולים ושולח הצעות ישירות לוואטסאפ.',
    highlights: [
      'שליפה חיה מתוך מאגר טיולים וקרוזים מתעדכן',
      'סנכרון אוטומטי מלא למערכת ניהול הלידים ולוואטסאפ',
      'הקלטה, תמלול ודוח מרוכז לצוותי המכירות'
    ],
    accent: 'teal'
  },
  {
    company: 'גוף מוביל בענף הביטוח והפיננסים',
    sector: 'שיחות יוצאות, נכנסות, Follow-Up ו-QA',
    metric: '100%',
    metricLabel: 'בקרת איכות ורגולציה בכל שיחה',
    description:
      'מערך משולב של שיחות יוצאות ונכנסות עם מנגנון Follow-Up אוטומטי המכבד שעות עסקים, שבתות וחגים — כולל אימות זהות לקוח, הצהרות בריאות וביקורת ציות אוטומטית מלאה.',
    highlights: [
      'ביקורת QA אוטומטית על 100% מהשיחות לפי נהלי הארגון',
      'חיוג חוזר חכם לשיחות ללא מענה או תפוס בשעות מותרות בלבד',
      'גיבוי הקלטות מאובטח בענן מבודד ודוחות למנהלים'
    ],
    accent: 'green'
  },
  {
    company: 'סוכנות ביטוח פעילה',
    sector: 'מענה מיידי והמרת לידים 24/7',
    metric: '+35%',
    metricLabel: 'עלייה בסגירת פוליסות',
    description:
      'עלייה מתועדת בסגירת פוליסות הודות למענה קולי מיידי ללידים שמגיעים מחוץ לשעות הפעילות, סינון צרכים אוטומטי והעברת לקוחות בשלים ישירות לסוכנים.',
    highlights: [
      'אפס המתנה ללידים שמגיעים בערב ובסופי שבוע',
      'אימות נתונים וסינון מקדים לפני חזרת הסוכן',
      'הגדלת החזר ההשקעה (ROI) על תקציבי השיווק'
    ],
    accent: 'gold'
  }
];

export default function EnterpriseImpactSection({ onOpenLeadModal }) {
  return (
    <section id="enterprise-impact" className="enterprise-impact-section" dir="rtl">
      <div className="enterprise-impact-inner">
        <div className="enterprise-impact-header scroll-reveal">
          <div className="enterprise-badge">
            <BarChart3 size={16} />
            <span>מספרים אמיתיים ממערכות ייצור פעילות בישראל</span>
          </div>
          <h2 className="section-title">
            לא הבטחות במצגת — תוצאות שמנהלי מוקדים ומנכ״לים רואים בשורה התחתונה
          </h2>
          <p className="enterprise-subtitle">
            נתונים מצרפיים ממערכות חיות של Bot 10 הפועלות היום בתיירות, ביטוח ומוקדי שירות — בשיחות נכנסות, שיחות יוצאות ומערכי Follow-Up אוטומטיים.
          </p>
        </div>

        {/* 4 Executive KPI Tiles */}
        <div className="enterprise-kpi-grid">
          {KPI_TILES.map((kpi, idx) => (
            <div
              key={idx}
              className={`enterprise-kpi-card accent-${kpi.accent} scroll-reveal-scale`}
              data-delay={`${idx * 0.08}`}
            >
              <div className={`enterprise-kpi-value accent-${kpi.accent}`}>{kpi.value}</div>
              <div className="enterprise-kpi-label">{kpi.label}</div>
              <div className="enterprise-kpi-sub">{kpi.sub}</div>
            </div>
          ))}
        </div>

        {/* 3 NDA-Safe Anonymized Case Studies */}
        <div className="enterprise-cases-grid">
          {CASE_STUDIES.map((cs, idx) => (
            <article
              key={idx}
              className={`enterprise-case-card accent-${cs.accent} scroll-reveal-scale`}
              data-delay={`${idx * 0.1}`}
            >
              <div className="enterprise-case-top">
                <div className="enterprise-case-company-wrap">
                  <Building2 size={18} className={`case-icon accent-${cs.accent}`} />
                  <h3 className="enterprise-case-company">{cs.company}</h3>
                </div>
                <span className="enterprise-case-sector">{cs.sector}</span>
              </div>

              <div className={`enterprise-case-metric accent-${cs.accent}`}>
                <span className="enterprise-case-num">{cs.metric}</span>
                <span className="enterprise-case-metric-lbl">{cs.metricLabel}</span>
              </div>

              <p className="enterprise-case-desc">{cs.description}</p>

              <ul className="enterprise-case-list">
                {cs.highlights.map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 size={15} className={`case-check accent-${cs.accent}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Featured Client Testimonial (Newcom) */}
        <figure className="client-testimonial-spotlight scroll-reveal-scale" aria-label="המלצת לקוח — ניוקום סוכנות לביטוח">
          <div className="client-testimonial-accent-bar" aria-hidden="true" />
          <div className="client-testimonial-top">
            <div className="client-testimonial-quote-icon" aria-hidden="true">
              <Quote size={22} />
            </div>
            <span className="client-testimonial-badge">המלצת לקוח ארגוני</span>
            <img
              src={newcomLogo}
              alt="ניוקום סוכנות לביטוח"
              className="client-testimonial-logo"
              loading="lazy"
            />
          </div>
          <blockquote className="client-testimonial-text">
            ״במסגרת תהליכי החדשנות והאוטומציה בניוקום, עבדנו עם צוות BOT10 על פיתוח והטמעת סוכן קולי חכם לביצוע שיחות אימות עסקה בתחום הביטוח. המערכת אפשרה לנו להפוך תהליך תפעולי מורכב וידני לתהליך אוטומטי, מובנה ומבוקר, תוך ייעול עבודת המחלקה וצמצום התלות במשאבים אנושיים. לאורך הפרויקט זכינו לליווי מקצועי, לקשב לצרכים העסקיים שלנו ולנכונות לבצע התאמות ולדייק את הפתרון בהתאם לדרישותינו. אנו מעריכים את העבודה המשותפת ואת היכולת של בוט10 לתרגם צורך עסקי מורכב לפתרון טכנולוגי יישומי.״
          </blockquote>
          <figcaption className="client-testimonial-author">
            <span className="client-testimonial-name">יסמין לייטאו</span>
            <span className="client-testimonial-role">מנהלת מערכי שירות, תפעול ופרויקטי AI | ניוקום סוכנות לביטוח</span>
          </figcaption>
        </figure>

        <p className="enterprise-footnote">
          * מטעמי סודיות עסקית (NDA), שמות לקוחות נוספים ונתונים מפורטים מוצגים בפגישת אפיון בלבד. נתוני הפעילות מבוססים על מערכות ייצור חיות של Bot 10.
        </p>

        {/* Bottom CTA Row */}
        <div className="enterprise-cta-row scroll-reveal">
          <button
            type="button"
            className="cta-button btn-shimmer enterprise-primary-cta"
            onClick={() => onOpenLeadModal && onOpenLeadModal('enterprise_impact_cta')}
          >
            <span>תאמו פגישת אפיון ובניית מודל חיסכון</span>
            <ArrowLeft size={19} />
          </button>
          <a href="#try-bot-live" className="cta-button-secondary enterprise-secondary-cta">
            <PhoneCall size={18} />
            <span>או בדקו את המערכת בשיחה חיה עכשיו</span>
          </a>
        </div>
      </div>
    </section>
  );
}
