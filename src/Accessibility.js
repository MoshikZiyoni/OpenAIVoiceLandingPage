import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const CustomStyles = () => (
  <style>{`
    body {
      direction: rtl;
      font-family: 'IBM Plex Sans Hebrew', sans-serif;
      background-color: #fefef9;
    }
    .container {
      max-width: 900px;
      margin: 40px auto;
      padding: 40px;
      background-color: #ffffff;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.08);
      color: #07455c;
      line-height: 1.8;
      text-align: right;
    }
    h1 {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 20px;
      color: #07455c;
    }
    h2 {
      font-size: 1.8rem;
      font-weight: 600;
      margin-top: 30px;
      margin-bottom: 15px;
      color: #1c7d95;
      border-bottom: 2px solid #f9bb2b;
      padding-bottom: 5px;
    }
    ul {
      list-style-position: inside;
      padding-right: 20px;
    }
    li {
      margin-bottom: 10px;
    }
    .footer-link {
        display: block;
        text-align: center;
        margin-top: 40px;
        font-size: 1.1rem;
        color: #07455c;
        text-decoration: none;
        font-weight: 600;
        transition: color 0.3s;
    }
    .footer-link:hover {
        color: #f9bb2b;
    }
  `}</style>
);

export default function AccessibilityPage() {
  return (
    <div>
      <Helmet>
        <title>הצהרת נגישות | Bot 10</title>
        <meta name="description" content="הצהרת הנגישות של אתר Bot 10. אנו מחויבים להנגשת האתר והשירותים לכלל האוכלוסייה בהתאם לתקן הישראלי." />
        <link rel="canonical" href="https://bot-10.com/accessibility" />
        <meta name="robots" content="index, follow" />
      </Helmet>
      <CustomStyles />
      <div className="container">
        <h1>הצהרת נגישות</h1>
        <p>
          אנחנו מחויבים להנגיש את האתר שלנו לכלל האוכלוסייה, כולל אנשים עם מוגבלויות.
          אנו רואים בנגישות חלק בלתי נפרד מהמאמץ שלנו להעניק חוויית גלישה טובה ושוויונית לכל המשתמשים.
          הנגשת האתר היא ערך עליון עבורנו, ואנו פועלים ללא הפסקה כדי לוודא שכל אחד, ללא קשר למגבלותיו, יוכל לגלוש באתר בצורה פשוטה ונוחה.
        </p>

        <h2>התאמה לתקנים</h2>
        <p>
          האתר שלנו עומד בדרישות תקן הנגישות הישראלי (תקן ישראלי 5568) ובדרישות תקן הנגישות הבינלאומי של ארגון W3C (Web Content Accessibility Guidelines 2.1) ברמה AA. מטרת התקנים הללו היא להבטיח שכל משתמש, ללא קשר למגבלות פיזיות או קוגניטיביות, יוכל לגלוש בקלות ולהנות מהתוכן המוצע באתר.
        </p>

        <h2>אמצעי הנגשה באתר</h2>
        <p>במסגרת הנגשת האתר, ננקטו מספר אמצעים, כולל:</p>
        <ul>
          <li><b>ניווט באמצעות מקלדת:</b> האתר מאפשר גלישה בכל העמודים בעזרת מקלדת בלבד, ללא צורך בעכבר.</li>
          <li><b>שימוש בכותרות ותגיות:</b> התוכן באתר מוצג באמצעות כותרות ותגיות טקסט המובנות למנועי חיפוש וקוראי מסך, המאפשרות למשתמשים עם מוגבלויות ראייה להבין את תוכן הדפים בצורה ברורה.</li>
          <li><b>ניגודיות צבעים:</b> באתר קיימת אפשרות לבחירת ניגודיות צבעים מוגברת כדי להקל על אנשים עם לקויות ראייה ורגישות לאור.</li>
          <li><b>תמונות עם תיאורי טקסט חלופי (ALT):</b> כל התמונות באתר כוללות טקסט חלופי המאפשר למשתמשי קוראי מסך להבין את התוכן הוויזואלי.</li>
          <li><b>הנגשה בשפות שונות:</b> האתר נבנה באופן המאפשר שימוש בקוראי מסך בשפות שונות בהתאם לצרכי המשתמש.</li>
          <li><b>הימנעות מהבהובים:</b> באתר אין שימוש בתכנים מהבהבים העלולים לגרום לאי נוחות למשתמשים עם רגישויות לאור או למשתמשים הסובלים מאפילפסיה.</li>
        </ul>

        <h2>תמיכה בדפדפנים וטכנולוגיות</h2>
        <p>האתר נבדק ותואם לדפדפנים השונים ולמערכות הפעלה נפוצות, כולל:</p>
        <ul>
          <li>Google Chrome</li>
          <li>Mozilla Firefox</li>
          <li>Microsoft Edge</li>
          <li>Apple Safari</li>
        </ul>
        <p>בנוסף, האתר מותאם לשימוש במכשירים ניידים וטאבלטים במגוון מערכות הפעלה, כמו Android ו-iOS, ומאפשר חוויית גלישה נגישה גם במכשירים ניידים.</p>

        <h2>המשך תחזוקת הנגישות</h2>
        <p>
          אנו ממשיכים במאמצינו לשפר ולתחזק את רמת הנגישות של האתר באופן קבוע, במטרה להתאים אותו לשינויים הטכנולוגיים המתמשכים ולדרישות התקנים. צוות האתר עוקב אחרי העדכונים והשינויים בתקן הנגישות ובמערכות הדיגיטליות, כדי להבטיח שכל עדכון ותוספה יתבצעו בהתאם לסטנדרטים הגבוהים ביותר של נגישות.
        </p>

        <h2>צור קשר</h2>
        <p>
          למרות מאמצינו להבטיח שהאתר יהיה נגיש לכל משתמש, ייתכן ויתגלו מקרים בהם התוכן או תכונות מסוימות לא נגישים באופן מלא. במידה ונתקלת בקשיים בגלישה באתר או יש לך שאלות או הצעות בנושא הנגישות, נשמח לעמוד לשירותך.
        </p>
        <p>ניתן לפנות אלינו דרך טופס "צור קשר" בדף המיועד לכך, ואנו נעשה כל שביכולתנו כדי לתת מענה מהיר ומקצועי.</p>

        <h2>תאריך עדכון ההצהרה</h2>
        <p>הצהרת הנגישות עודכנה לאחרונה בתאריך: 10.04.2025.</p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginTop: '40px' }}>
          <Link to="/" className="footer-link" style={{ marginTop: 0 }}>חזרה לדף הבית</Link>
          <Link to="/privacy" className="footer-link" style={{ marginTop: 0 }}>מדיניות פרטיות</Link>
        </div>
      </div>
    </div>
  );
}
