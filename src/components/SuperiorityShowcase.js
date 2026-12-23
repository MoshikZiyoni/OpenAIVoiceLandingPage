import React from 'react';
import {
  Zap,
  Heart,
  ArrowLeft,
  Award,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  TrendingUp
} from 'lucide-react';

const EMOTION_CHIPS = [
  '😄 צחוקים וחיוך בקול',
  '🌬️ נשימות והפסקות טבעיות',
  '🤔 היסוסים ספונטניים',
  '❤️ אמפתיה והקשבה אמיתית',
  '🎯 התאמת טון ורגש ללקוח',
  '🎙️ אינטונציה חיה בעברית מושלמת'
];

const ENTERPRISE_PILLARS = [
  {
    icon: ShieldCheck,
    accent: 'security',
    badge: 'ביטחון וציות',
    title: 'אבטחה, פרטיות ורגולציה ברמת ארגון',
    description:
      'מנהלי מוקדים וביטוח לא יכולים להסתכן בבוט פרוץ. אצלנו כל שיחה מאובטחת, מתועדת ועוברת בקרת ציות אוטומטית מלאה.',
    bullets: [
      'אימות זהות לקוח מאובטח בשיחה (ת״ז + תאריך לידה)',
      'ביקורת QA אוטומטית על 100% מהשיחות מול צ׳קליסט רגולטורי',
      'הקלטות ותיעוד מוגנים בענן מבודד וגיבוי מסודר למנהלים',
      'חוקיות קשיחה לשעות עסקים, שבתות וחגים ללא חריגות'
    ]
  },
  {
    icon: Cpu,
    accent: 'engineering',
    badge: 'מותאם לתהליכי הליבה',
    title: 'הנדסה מותאמת אישית — לא מוצר מדף',
    description:
      'לא עוד תבנית גנרית שמנסה למכור לכולם אותו דבר. צוות המייסדים ההנדסי (מפתח Full-Stack ומומחה NLP עם ניסיון בחברות Fortune-500 + מהנדס תעשייה וניהול) תופר פתרון בדיוק לתהליכים שלכם.',
    bullets: [
      'הצהרות בריאות, אימותי עסקאות ושליפה מקטלוגים חיים בזמן אמת',
      'חיבור דו-כיווני מלא ל-ERP, CRM (Monday, Priority, Salesforce) ומרכזיות',
      'תמיכה מלאה בשיחות נכנסות, שיחות יוצאות ו-Follow-Up חכם',
      'שילוב API פנימי ומסכי בקרה מותאמים לארגון'
    ]
  },
  {
    icon: TrendingUp,
    accent: 'results',
    badge: 'מדידה בכסף וב-SLA',
    title: 'הבנה עסקית ותוצאות בכסף',
    description:
      'אנחנו מדברים בשפה של מנכ״לים וסמנכ״לי תפעול: KPIs ברורים, הורדת עומס אמיתית מהמוקד וחיסכון ישיר בתקציב כוח האדם ומיקור החוץ.',
    bullets: [
      'הורדת אלפי שיחות עומס ומענה מיידי ל-45% השיחות מחוץ לשעות המוקד',
      'חיסכון ישיר של עשרות עד מאות אלפי שקלים במיקור חוץ וגיוס נציגים',
      'יעילות תפעולית של 1:10 מול נציג אנושי בשיחות סינון ושירות',
      'דשבורד ניהול מתקדם עם ציון AI אוטומטי לכל שיחה וייצוא לאקסל'
    ]
  }
];

export default function SuperiorityShowcase({ onOpenLeadModal }) {
  return (
    <section id="why-number-one" className="superiority-section" dir="rtl" style={{ position: 'relative' }}>
      <span id="features" style={{ position: 'absolute', top: '-90px', visibility: 'hidden' }} />
      <div className="superiority-inner">
        <div className="superiority-header scroll-reveal">
          <div className="superiority-badge">
            <Award size={16} />
            <span>ב-2027 מהירות ואנושיות זה הבייסיק</span>
          </div>
          <h2 className="section-title">
            לא עוד &quot;בוט מכירות&quot; או &quot;בוט שירות&quot; — תשתית ארגונית שפותרת בעיות עסקיות אמיתיות
          </h2>
          <p className="superiority-subtitle">
            כל המתחרים עדיין נלחמים על מי מדבר הכי מהר או הכי זול. אצלנו מהירות תגובה של פחות משנייה ורגש אנושי הם רק שכבת הבסיס. היתרון של Bot 10 הוא באבטחה, בהנדסה מותאמת אישית ובתוצאות שנמדדות בכסף.
          </p>
        </div>

        {/* Layer 1: Compact Baseline Standard in 2027 */}
        <div className="baseline-2027-box scroll-reveal">
          <div className="baseline-2027-head">
            <span className="superiority-layer-pill baseline">
              שכבה 1 — סטנדרט הבסיס שלנו ב-2027
            </span>
            <span className="superiority-layer-note">
              מה שאצלנו מובן מאליו מהיום הראשון — ואיפה שרוב השוק עדיין תקוע
            </span>
          </div>

          <div className="baseline-2027-grid">
            <div className="baseline-col">
              <div className="baseline-col-head">
                <div className="baseline-icon speed">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="baseline-col-title">&lt; 1 שניה לתגובה (0.5–0.8 שנ׳)</h3>
                  <p className="baseline-col-sub">טיפול טבעי בקטיעות (Barge-In) ואפס שתיקות מביכות</p>
                </div>
              </div>

              <div className="latency-compare-box compact">
                <div className="latency-row">
                  <div className="latency-row-head">
                    <span className="latency-label bot10">Bot 10 (זמן-אמת)</span>
                    <span className="latency-value bot10">~0.5–0.8 שנ׳</span>
                  </div>
                  <div className="latency-bar-track">
                    <div className="latency-bar-fill-bot10" />
                  </div>
                </div>
                <div className="latency-row">
                  <div className="latency-row-head">
                    <span className="latency-label comp">בוטים מתחרים בשוק</span>
                    <span className="latency-value comp">2.5–4.5 שנ׳</span>
                  </div>
                  <div className="latency-bar-track">
                    <div className="latency-bar-fill-comp" />
                  </div>
                </div>
              </div>
            </div>

            <div className="baseline-col">
              <div className="baseline-col-head">
                <div className="baseline-icon emotion">
                  <Heart size={20} />
                </div>
                <div>
                  <h3 className="baseline-col-title">100% נוכחות אנושית ורגשות</h3>
                  <p className="baseline-col-sub">אינטונציה טבעית בעברית מדוברת + שכפול קול אישי (Voice Cloning)</p>
                </div>
              </div>

              <div className="emotion-chips-grid compact">
                {EMOTION_CHIPS.map((chip, idx) => (
                  <span key={idx} className="emotion-chip compact">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2: Enterprise Differentiators */}
        <div className="superiority-layer-header enterprise-layer scroll-reveal">
          <span className="superiority-layer-pill enterprise">
            שכבה 2 — מה שבאמת קובע לארגונים גדולים ומנהלי מוקדים
          </span>
          <p className="superiority-layer-note">
            הסיבה שארגונים, חברות ביטוח ומוקדים עתירי שיחות בוחרים בנו על פני מוצרי מדף
          </p>
        </div>

        <div className="superiority-enterprise-grid">
          {ENTERPRISE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className={`superiority-enterprise-card accent-${pillar.accent} scroll-reveal-scale`}
                data-delay={`${idx * 0.1}`}
              >
                <div className="sup-ent-top">
                  <div className={`sup-ent-icon accent-${pillar.accent}`}>
                    <Icon size={24} />
                  </div>
                  <span className={`sup-ent-badge accent-${pillar.accent}`}>
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="sup-ent-title">{pillar.title}</h3>
                <p className="sup-ent-desc">{pillar.description}</p>
                <ul className="superiority-bullets">
                  {pillar.bullets.map((bullet, bIdx) => (
                    <li key={bIdx}>
                      <CheckCircle2 size={16} className={`sup-check ent-${pillar.accent}`} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="superiority-cta-row scroll-reveal">
          <a href="#try-bot-live" className="cta-button btn-shimmer superiority-cta-btn">
            <span>בדקו את סטנדרט הבסיס שלנו בשיחה חיה עכשיו</span>
            <ArrowLeft size={19} />
          </a>
          <button
            type="button"
            className="cta-button-secondary superiority-secondary-btn"
            onClick={() => onOpenLeadModal && onOpenLeadModal('superiority_enterprise_cta')}
          >
            <span>תאמו פגישת אפיון הנדסי לארגון</span>
            <ArrowLeft size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
