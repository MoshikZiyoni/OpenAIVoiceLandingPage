import React from 'react';
import {
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  PhoneCall,
  Building2,
  Clock,
  TrendingUp
} from 'lucide-react';

const KPI_TILES = [
  {
    value: '11,400+',
    label: 'שיחות ייצור מאומתות',
    sub: '12,800+ דקות שיחה פעילות במוקדים אמיתיים',
    accent: 'gold'
  },
  {
    value: '45.3%',
    label: 'שיחות מחוץ לשעות המוקד',
    sub: 'ערבים וסופ״ש שנענו מיד במקום לאבד לקוחות',
    accent: 'teal'
  },
  {
    value: '100%',
    label: 'בקרת איכות ורגולציה (QA)',
    sub: 'בדיקת 11 נקודות בכל שיחה — לעומת 1%–2% במוקד אנושי',
    accent: 'green'
  },
  {
    value: '₪150K+',
    label: 'עלות שנתית של משרת מוקד',
    sub: '₪12K–₪14K/חודש עלות מעביד למשמרת אחת בלבד',
    accent: 'amber'
  }
];

const CASE_STUDIES = [
  {
    company: 'בשביל הזהב',
    sector: 'תיירות וקרוזים · שיחות נכנסות 24/7',
    metric: '6,397',
    metricLabel: 'שיחות נכנסות ב-7.5 חודשים (99.6% השלמה)',
    description:
      'עד 1,219 שיחות בחודש שיא (יוני–אוגוסט מעל 1,000 בחודש) ו-3,642 לקוחות ייחודיים. 45.3% מהשיחות (2,896 שיחות) נענו מחוץ לשעות המוקד — ערבים, שישי-שבת ובוקר מוקדם.',
    highlights: [
      'שליפה חיה מתוך קטלוג של 152 טיולים וקרוזים',
      'סנכרון מלא מול Monday.com ושליחת מסלול בוואטסאפ',
      'הקלטה, תמלול ודוח מרוכז לנציגי המכירות'
    ],
    accent: 'teal'
  },
  {
    company: 'ניוקום',
    sector: 'ביטוח ורגולציה · יוצאות + נכנסות + Follow-Up',
    metric: '~900',
    metricLabel: 'שיחות ביטוח אמיתיות · 100% ביקורת QA',
    description:
      'מערך מלא של שיחות יוצאות ונכנסות (815 יוצאות + 79 נכנסות) עם Follow-Up אוטומטי שמכבד שעות עסקים, שבתות וחגים — וביקורת ציות רגולטורית על כל שיחה ושיחה.',
    highlights: [
      'צ׳קליסט QA של 11 נקודות: ת״ז, הצהרת בריאות ואישור עסקה',
      'חיוג חוזר חכם לשיחות ללא מענה או תפוס',
      'גיבוי הקלטות מאובטח ב-S3 ודוחות HTML למנהלים'
    ],
    accent: 'green'
  },
  {
    company: 'גפן ביטוחים',
    sector: 'סוכנות ביטוח · מענה מיידי ללידים',
    metric: '+35%',
    metricLabel: 'עלייה בסגירת פוליסות',
    description:
      'עלייה מאומתת של 35% בסגירת פוליסות הודות למענה מיידי ללידים שהגיעו מחוץ לשעות הפעילות, סינון צרכים אוטומטי והעברת לקוחות בשלים ישירות לסוכנים.',
    highlights: [
      'אפס המתנה ללידים שמגיעים בערב ובסופי שבוע',
      'סינון ראשוני ואיסוף פרטים לפני חזרת הסוכן',
      'הגדלת החזר ההשקעה (ROI) על תקציב השיווק'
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
            הנתונים הבאים לקוחים ישירות ממערכות חיות של Bot 10 הפועלות היום בתיירות, ביטוח ומוקדי שירות — בשיחות נכנסות, שיחות יוצאות ומערכי Follow-Up אוטומטיים.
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

        {/* Real Israeli Rep Cost Comparison Box */}
        <div className="enterprise-cost-box scroll-reveal">
          <div className="enterprise-cost-header">
            <div className="enterprise-cost-pill">
              <TrendingUp size={15} />
              <span>השוואה כלכלית ריאלית לשוק הישראלי</span>
            </div>
            <h3 className="enterprise-cost-title">
              החשבון האמיתי: כמה באמת עולה נציג מוקד היום בישראל?
            </h3>
          </div>

          <div className="enterprise-cost-grid">
            <div className="enterprise-cost-col human">
              <div className="enterprise-cost-col-head">
                <AlertTriangle size={20} className="cost-icon-warn" />
                <span>נציג מוקד אנושי / מיקור חוץ (המצב הקיים)</span>
              </div>
              <div className="enterprise-cost-price warn">
                ₪12,000–₪14,000 <small>/ חודש למשרה</small>
              </div>
              <div className="enterprise-cost-yearly">
                ₪144,000–₪168,000 בשנה עלות מעביד מלאה למשמרת אחת בלבד
              </div>
              <ul className="enterprise-cost-list">
                <li>
                  <Clock size={16} className="cost-bullet-warn" />
                  <span>שכר ברוטו + פנסיה/סוציאליות (~25–30%) + עמדה, טלפוניה, הכשרה ותחלופה</span>
                </li>
                <li>
                  <Clock size={16} className="cost-bullet-warn" />
                  <span>כיסוי 24/7 (ערבים + סופ״ש) עולה ₪35,000–₪50,000+ לחודש</span>
                </li>
                <li>
                  <Clock size={16} className="cost-bullet-warn" />
                  <span>שיחה אחת בכל רגע, תורים בשעות שיא ודגימת QA של 1%–2% בלבד</span>
                </li>
              </ul>
            </div>

            <div className="enterprise-cost-col bot10">
              <div className="enterprise-cost-col-head">
                <ShieldCheck size={20} className="cost-icon-good" />
                <span>תשתית Bot 10 לארגונים (החלופה ההנדסית)</span>
              </div>
              <div className="enterprise-cost-price good">
                חיסכון ₪120,000–₪220,000+ <small>/ שנה</small>
              </div>
              <div className="enterprise-cost-yearly good">
                מול גיוס נציגים נוספים או מוקד מיקור חוץ בהיקף של 1,000+ שיחות בחודש
              </div>
              <ul className="enterprise-cost-list">
                <li>
                  <CheckCircle2 size={16} className="cost-bullet-good" />
                  <span>מכסה את כל 45% השיחות מחוץ לשעות הפעילות + שיחות מקביליות ללא תור 24/7/365</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="cost-bullet-good" />
                  <span>אינטגרציה דו-כיוונית ל-CRM/ERP + שיחות נכנסות, יוצאות ו-Follow-Up אוטומטי</span>
                </li>
                <li>
                  <CheckCircle2 size={16} className="cost-bullet-good" />
                  <span>100% תמלול, הקלטה וביקורת רגולציה אוטומטית בכל שיחה ושיחה</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3 Verified Production Case Studies */}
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

        <p className="enterprise-footnote">
          * הנתונים המספריים מבוססים על רשומות מערכות ייצור פעילות של Bot 10 (עד דצמבר 2026). הערכות החיסכון הכספי מחושבות לפי עלויות מעביד מקובלות לנציגי מוקד בישראל ובהתאם להיקף הפעילות.
        </p>

        {/* Bottom CTA Row */}
        <div className="enterprise-cta-row scroll-reveal">
          <button
            type="button"
            className="cta-button btn-shimmer enterprise-primary-cta"
            onClick={() => onOpenLeadModal && onOpenLeadModal('enterprise_impact_cta')}
          >
            <span>תאמו פגישת אפיון ובניית מודל חיסכון לארגון שלכם</span>
            <ArrowLeft size={19} />
          </button>
          <a href="#try-bot-live" className="cta-button-secondary enterprise-secondary-cta">
            <PhoneCall size={18} />
            <span>או בדקו את המערכת בשיחה חיה עכשיו (30 שנ׳)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
