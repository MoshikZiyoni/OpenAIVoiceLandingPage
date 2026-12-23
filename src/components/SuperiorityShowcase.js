import React from 'react';
import { Zap, Heart, ArrowLeft, Award, CheckCircle2 } from 'lucide-react';

const EMOTION_CHIPS = [
  '😄 צחוקים וחיוך בקול',
  '🌬️ נשימות והפסקות טבעיות',
  '🤔 היסוסים ספונטניים',
  '❤️ אמפתיה והקשבה אמיתית',
  '🎯 התאמת טון ורגש ללקוח',
  '🎙️ אינטונציה חיה בעברית מושלמת'
];

export default function SuperiorityShowcase() {
  return (
    <section id="why-number-one" className="superiority-section" dir="rtl">
      <div className="superiority-inner">
        <div className="superiority-header scroll-reveal">
          <div className="superiority-badge">
            <Award size={16} />
            <span>הסטנדרט הגבוה בישראל לסוכני AI קוליים</span>
          </div>
          <h2 className="section-title">
            למה Bot 10 מוביל את השוק בפער — ואיך מרגישים את זה כבר במשפט הראשון
          </h2>
          <p className="superiority-subtitle">
            רוב הבוטים בשוק גורמים ללקוח להבין אחרי שנייה שהוא מדבר עם מכונה. אצלנו שילוב של מהירות תגובה קיצונית ואנושיות עמוקה מייצר שיחה שאי אפשר להבדיל בינה לבין הנציג הכי טוב שלכם.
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

        <div className="superiority-cta-wrap scroll-reveal">
          <a href="#try-bot-live" className="cta-button btn-shimmer superiority-cta-btn">
            <span>בדקו את המהירות והאנושיות בטלפון שלכם עכשיו</span>
            <ArrowLeft size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}
