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

        {/* Layer 1: Baseline Standard in 2027 */}
        <div className="superiority-layer-header scroll-reveal">
          <span className="superiority-layer-pill baseline">
            שכבה 1 — סטנדרט הבסיס שלנו ב-2027
          </span>
          <p className="superiority-layer-note">
            הדברים שאצלנו מובנים מאליהם מהיום הראשון — ואיפה שרוב השוק עדיין תקוע
          </p>
        </div>

        <div className="superiority-grid">
          {/* Pillar 1: Sub-second Latency */}
          <div className="superiority-card scroll-reveal-scale" data-delay="0">
            <div className="superiority-card-top">
              <div className="superiority-icon-wrap speed">
                <Zap size={28} />
              </div>
              <div className="superiority-metric-pill speed">
                <span>&lt; 1 שניה</span>
                <small>0.5–0.8 שנ׳ לתחילת תשובה</small>
              </div>
            </div>

            <h3 className="superiority-card-title">
              מהירות תגובה של פחות משנייה (ואפשר גם פחות מזה)
            </h3>
            <p className="superiority-card-desc">
              בזמן שאצל המתחרים יש שתיקה מביכה של 3–4 שניות אחרי כל משפט, המנוע שלנו מתחיל לענות כמעט מיד — בקצב של שיחה אנושית טבעית.
            </p>

            <div className="latency-compare-box">
              <div className="latency-row">
                <div className="latency-row-head">
                  <span className="latency-label bot10">Bot 10 (מנוע זמן-אמת)</span>
                  <span className="latency-value bot10">~0.5–0.8 שנ׳</span>
                </div>
                <div className="latency-bar-track">
                  <div className="latency-bar-fill-bot10" />
                </div>
                <div className="latency-caption bot10">תגובה מיידית, אפס שתיקות מביכות</div>
              </div>

              <div className="latency-row">
                <div className="latency-row-head">
                  <span className="latency-label comp">בוטים מתחרים בשוק</span>
                  <span className="latency-value comp">2.5–4.5 שנ׳</span>
                </div>
                <div className="latency-bar-track">
                  <div className="latency-bar-fill-comp" />
                </div>
                <div className="latency-caption comp">השהיה שמסגירה שזה בוט וגורמת לניתוקים</div>
              </div>
            </div>

            <ul className="superiority-bullets">
              <li>
                <CheckCircle2 size={17} className="sup-check" />
                <span>תגובה זורמת בזמן אמת — ואף מתחת לחצי שנייה בתסריטים ממוקדים</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="sup-check" />
                <span>טיפול טבעי בקטיעות (Barge-In): עוצר מיד כשהלקוח נכנס לדבריו</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="sup-check" />
                <span>אפס המתנות והשהיות בין משפט למשפט לאורך כל השיחה</span>
              </li>
            </ul>
          </div>

          {/* Pillar 2: Human Emotions & Nuances */}
          <div className="superiority-card scroll-reveal-scale" data-delay="0.12">
            <div className="superiority-card-top">
              <div className="superiority-icon-wrap emotion">
                <Heart size={28} />
              </div>
              <div className="superiority-metric-pill emotion">
                <span>100% נוכחות אנושית</span>
                <small>רגש, טון וחיוך בקול</small>
              </div>
            </div>

            <h3 className="superiority-card-title">
              רגשות, צחוקים וניואנסים אנושיים — ממש כמו בן אדם
            </h3>
            <p className="superiority-card-desc">
              הבוט שלנו לא מקריא טקסט מונוטוני. הוא קורא את המצב של הלקוח, מתאים את הקצב והרגש בזמן אמת, ומגיב עם צחוקים קלים, נשימות והיסוסים טבעיים — ממש כמו נציג אנושי מוביל.
            </p>

            <div className="emotion-chips-grid">
              {EMOTION_CHIPS.map((chip, idx) => (
                <span key={idx} className="emotion-chip">
                  {chip}
                </span>
              ))}
            </div>

            <ul className="superiority-bullets">
              <li>
                <CheckCircle2 size={17} className="sup-check emotion" />
                <span>מזהה התנגדויות, היסוס או חוסר סבלנות ומשנה גישה בהתאם</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="sup-check emotion" />
                <span>אינטונציה חמה וטבעית בעברית מדוברת — לא עברית מתורגמת או נוקשה</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="sup-check emotion" />
                <span>שילוב מושלם עם שכפול קול אישי (Voice Cloning) של בעל העסק</span>
              </li>
            </ul>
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
