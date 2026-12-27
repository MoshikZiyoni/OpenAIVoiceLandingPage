import React from 'react';
import { CheckCircle2, Sparkles, ArrowLeft, Shield } from 'lucide-react';
import prices_logo from '../prices.webp';

const PRICING_PLANS = [
  {
    id: 'solo',
    name: 'Solo לעצמאים',
    badge: 'לעצמאים בלבד ✨',
    target: 'לעצמאים ובעלי מקצוע שרוצים מענה מיידי לכל שיחה שלא נענתה',
    priceDisplay: '₪600 / חודש',
    priceSub: 'חודש ראשון: ₪450 הקמה כולל 150 דקות · מהחודש השני: ריטיינר ₪600 ל-150 דקות (+ מע״מ)',
    ctaText: 'לשיחת היכרות וסגירת הפרטים',
    featured: false,
    isSolo: true,
    bullets: [
      'קול מותאם אישית ורגשות אנושיים טבעיים כבר מהרגע הראשון',
      '150 דקות שיחה נכנסות בחודש (מענה 24/7 לשיחות שלא נענו)',
      'מספר וירטואלי ייעודי + הפניית שיחות קלה מהנייד שלך',
      'חיבור ליומן Google אחד + סיכום שיחה מיידי למייל או לטלגרם (וואטסאפ בתוספת תשלום)',
      'התאמה אישית למקצוע שלך בשיחה ישירה מולי — ללא התחייבות'
    ]
  },
  {
    id: 'start',
    name: 'Business Start',
    badge: null,
    target: 'לעסקים שרוצים להפסיק לפספס שיחות ולידים',
    priceDisplay: 'החל מ-₪1,000 / חודש',
    priceSub: 'כולל 600 דקות שיחה · הקמה ואפיון חד-פעמי (החל מ-₪3,000)',
    ctaText: 'לבדיקת התאמה והצעת מחיר',
    featured: false,
    bullets: [
      'מענה קולי אנושי 24/7 לשיחות נכנסות',
      'סינון לידים וקביעת פגישות ביומן',
      'מספר וירטואלי ייעודי + תמלול והקלטת שיחות',
      'סיכום שיחה מיידי למייל / טלגרם / Google Sheets (וואטסאפ בתוספת תשלום)',
      'אפיון והקמת תסריט שיחה מותאם אישית'
    ]
  },
  {
    id: 'pro',
    name: 'Pro AI & Voice Clone',
    badge: 'הכי פופולרי ⭐',
    target: 'לעסקים ומוקדים עם זרם לידים שדורשים אוטומציה מלאה',
    priceDisplay: 'מותאם אישית לעסק',
    priceSub: '(ROI חיובי מהחודש הראשון)',
    ctaText: 'לתיאום שיחת אפיון והדגמה',
    featured: true,
    bullets: [
      'שכפול קול אישי (Voice Cloning) של בעל העסק/נציג',
      'חיוג אוטומטי ללידים קרים ומערך Follow-up חכם',
      'חיבור דו-כיווני מלא ל-CRM (Monday, HubSpot, Fireberry, Priority ועוד)',
      'דשבורד אנליטיקות בזמן אמת ושליטה בשעות/חגים',
      'תסריטי שיחה דינמיים לטיפול בהתנגדויות מכירה'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'מומלץ לארגונים ומוקדים 🛡️',
    target: 'לארגונים, חברות ביטוח ומוקדים עתירי שיחות',
    priceDisplay: 'פתרון ארגוני מותאם',
    priceSub: '(חיסכון ריאלי של ₪120K–₪220K+ בשנה מול מוקד/מיקור חוץ)',
    ctaText: 'לתיאום פגישת מומחה',
    featured: false,
    isEnterprise: true,
    bullets: [
      'תמיכה באלפי דקות ושיחות נכנסות, יוצאות ו-Follow-Up במקביל',
      '100% בקרת איכות ורגולציה (QA) לכל שיחה + אימות זהות לקוח',
      'התממשקות API / ERP / CRM / מרכזייה מותאמת אישית',
      'אבטחת מידע, גיבוי הקלטות מבודד, ליווי הנדסי צמוד ו-SLA מובטח'
    ]
  }
];

export default function PricingSection({ onSelectPlan }) {
  const handlePlanClick = (planName) => {
    if (onSelectPlan) {
      onSelectPlan(planName);
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="pricing" className="section-full-width pricing-custom-section" dir="rtl" style={{ scrollMarginTop: '90px' }}>
      <div className="section-content">
        <div className="pricing-header-center scroll-reveal">
          <div className="pricing-badge-top">
            <Shield size={16} />
            <span>תמחור מבוסס ROI וחיסכון אמיתי מול עלות מוקד</span>
          </div>
          <h2 className="section-title">החבילות של Bot 10</h2>
          <p className="pricing-section-desc">
            מול עלות מעביד של ₪12,000–₪14,000 בחודש לנציג מוקד בודד — כל מסלול ב-Bot 10 כולל אפיון הנדסי מלא, התממשקות ישירה למערכות הארגון וליווי צמוד של המייסדים.
          </p>
          <div style={{ textAlign: 'center', marginBottom: '35px', marginTop: '10px' }}>
            <img src={prices_logo} alt="חבילות מחיר לבוט קולי Bot 10" className="logo-image" style={{ maxHeight: '70px' }} loading="lazy" decoding="async" />
          </div>
        </div>

        <div className="pricing-grid-4">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-card-v2 scroll-reveal ${plan.featured ? 'featured-card' : ''} ${plan.isEnterprise ? 'enterprise-card' : ''} ${plan.isSolo ? 'solo-card' : ''}`}
            >
              {plan.badge && (
                <div className="pricing-card-badge">
                  <Sparkles size={14} style={{ marginLeft: '4px' }} />
                  <span>{plan.badge}</span>
                </div>
              )}

              <div className="pricing-card-header">
                <h3 className="pricing-plan-name">{plan.name}</h3>
                <p className="pricing-plan-target">{plan.target}</p>
              </div>

              <div className="pricing-card-price-block">
                <div className="pricing-card-main-price">{plan.priceDisplay}</div>
                <div className="pricing-card-sub-price">{plan.priceSub}</div>
              </div>

              <div className="pricing-card-divider" />

              <div className="pricing-card-features-title">מה כלול בחבילה:</div>
              <ul className="pricing-card-bullets">
                {plan.bullets.map((bullet, i) => (
                  <li key={i} className="pricing-bullet-item">
                    <CheckCircle2 size={18} className="bullet-check-icon" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`cta-button ${plan.featured || plan.isEnterprise ? 'btn-shimmer' : 'btn-outline-gold'} pricing-plan-btn`}
                onClick={() => handlePlanClick(plan.name)}
              >
                <span>{plan.ctaText}</span>
                <ArrowLeft size={16} style={{ marginRight: '6px' }} />
              </button>

              <div className="pricing-card-guarantee">
                🔒 שיחת אפיון והדגמה אישית ללא עלות
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
