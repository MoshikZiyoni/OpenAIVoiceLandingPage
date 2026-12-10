const fs = require('fs');
const path = require('path');

const BUILD_DIR = path.join(__dirname, '..', 'build');

if (!fs.existsSync(BUILD_DIR)) {
  console.log('Build directory does not exist yet.');
  process.exit(0);
}

const baseIndexHtml = fs.readFileSync(path.join(BUILD_DIR, 'index.html'), 'utf-8');

const INITIAL_LOADER_HTML = '<div class="initial-loader" aria-label="טוען..."><div class="initial-loader-spinner"></div></div>';

// Helper to wrap body content inside #root
function generateBodyHtml(h1, subtitle, sections = [], faq = [], lang = 'he') {
  const isEn = lang === 'en';
  const isEs = lang === 'es';
  const isLtr = isEn || isEs;
  const sectionsHtml = sections.map(s => `
    <section style="margin-bottom: 28px;">
      <h2 style="font-size: 1.5rem; color: #0A76F0; margin-bottom: 12px;">${s.title}</h2>
      <p style="color: #334155; line-height: 1.7; font-size: 1.05rem;">${s.text}</p>
      ${s.bullets ? `<ul>${s.bullets.map(b => `<li style="margin-bottom: 8px;">${b}</li>`).join('')}</ul>` : ''}
    </section>
  `).join('');

  const faqHtml = faq.length > 0 ? `
    <section style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0;">
      <h2 style="font-size: 1.6rem; color: #0A76F0; margin-bottom: 20px;">${isEs ? 'Preguntas Frecuentes (FAQ)' : isEn ? 'Frequently Asked Questions (FAQ)' : 'שאלות ותשובות נפוצות (FAQ)'}</h2>
      ${faq.map(item => `
        <div style="margin-bottom: 18px;">
          <h3 style="font-size: 1.2rem; color: #1e293b; margin-bottom: 6px;">${item.q}</h3>
          <p style="color: #475569; line-height: 1.6;">${item.a}</p>
        </div>
      `).join('')}
    </section>
  ` : '';

  const navHtml = isEs ? `
      <nav aria-label="Navegación Principal">
        <a href="/es" style="margin: 0 10px; color: #0A76F0; text-decoration: none; font-weight: bold;">Inicio (ES)</a>
        <a href="/es#features" style="margin: 0 10px; color: #334155; text-decoration: none;">Funciones</a>
        <a href="/es#industries" style="margin: 0 10px; color: #334155; text-decoration: none;">Industrias</a>
        <a href="/es#pricing" style="margin: 0 10px; color: #334155; text-decoration: none;">Precios</a>
        <a href="/es#roi-calculator" style="margin: 0 10px; color: #334155; text-decoration: none;">Calculadora ROI</a>
        <a href="/en" style="margin: 0 10px; color: #334155; text-decoration: none;">EN</a>
        <a href="/" style="margin: 0 10px; color: #334155; text-decoration: none;">HE</a>
      </nav>
  ` : isEn ? `
      <nav aria-label="Main Navigation">
        <a href="/en" style="margin: 0 10px; color: #0A76F0; text-decoration: none; font-weight: bold;">Home (EN)</a>
        <a href="/en#features" style="margin: 0 10px; color: #334155; text-decoration: none;">Capabilities</a>
        <a href="/en#industries" style="margin: 0 10px; color: #334155; text-decoration: none;">Industries</a>
        <a href="/en#pricing" style="margin: 0 10px; color: #334155; text-decoration: none;">Pricing</a>
        <a href="/en#roi-calculator" style="margin: 0 10px; color: #334155; text-decoration: none;">ROI Calculator</a>
        <a href="/es" style="margin: 0 10px; color: #334155; text-decoration: none;">ES</a>
        <a href="/" style="margin: 0 10px; color: #334155; text-decoration: none;">HE</a>
      </nav>
  ` : `
      <nav aria-label="ניווט ראשי">
        <a href="/" style="margin: 0 10px; color: #0A76F0; text-decoration: none; font-weight: bold;">דף הבית</a>
        <a href="/virtual-secretary" style="margin: 0 10px; color: #334155; text-decoration: none;">מזכירה וירטואלית AI</a>
        <a href="/insurance-finance" style="margin: 0 10px; color: #334155; text-decoration: none;">סוכן AI לביטוח ופיננסים</a>
        <a href="/real-estate" style="margin: 0 10px; color: #334155; text-decoration: none;">בוט AI לנדל״ן ותיווך</a>
        <a href="/clinics-lawyers" style="margin: 0 10px; color: #334155; text-decoration: none;">מענה קולי למרפאות ועו״ד</a>
        <a href="/outbound-sales" style="margin: 0 10px; color: #334155; text-decoration: none;">בוט מכירות ושיחות יוצאות</a>
        <a href="/blog" style="margin: 0 10px; color: #334155; text-decoration: none;">בלוג ומאמרים</a>
        <a href="/roi-calculator" style="margin: 0 10px; color: #334155; text-decoration: none;">מחשבון ROI</a>
        <a href="/contactform" style="margin: 0 10px; color: #0A76F0; text-decoration: none; font-weight: bold;">צור קשר</a>
      </nav>
  `;

  return `
    <header style="padding: 20px; text-align: center; border-bottom: 1px solid #e2e8f0;">
      ${navHtml}
    </header>

    <main style="max-width: 1000px; margin: 0 auto; padding: 40px 20px; font-family: ${isLtr ? 'Inter, Assistant, sans-serif' : 'Assistant, sans-serif'}; direction: ${isLtr ? 'ltr' : 'rtl'}; text-align: ${isLtr ? 'left' : 'right'};">
      <h1 style="font-size: 2.2rem; font-weight: 800; color: #0f172a; margin-bottom: 16px; line-height: 1.3;">${h1}</h1>
      <p style="font-size: 1.2rem; color: #475569; margin-bottom: 35px; line-height: 1.6; font-weight: 500;">${subtitle}</p>
      ${sectionsHtml}
      ${faqHtml}

      <div style="margin-top: 50px; padding: 30px; background: #f8fafc; border-radius: 16px; text-align: center; border: 1px solid #e2e8f0;">
        <h3 style="font-size: 1.4rem; color: #0f172a; margin-bottom: 10px;">${isEs ? '¿Listo para escuchar un agente de voz IA diseñado para tu negocio?' : isEn ? 'Ready to hear a live AI voice agent built for your business?' : 'רוצים לראות הדגמה חיה עבור העסק שלכם?'}</h3>
        <p style="color: #64748b; margin-bottom: 20px;">${isEs ? 'Nuestro equipo de ingeniería construye, entrena y conecta tu agente de voz IA en 48 horas.' : isEn ? 'Our engineering team builds, trains, and connects your custom AI voice agent in 48 hours.' : 'צוות המומחים של Bot 10 יבנה עבורכם סוכן AI קולי מותאם אישית תוך 48 שעות.'}</p>
        <a href="${isEs ? '/es#contact' : isEn ? '/en#contact' : '/contactform'}" style="display: inline-block; background: #0A76F0; color: #fff; padding: 14px 32px; border-radius: 10px; text-decoration: none; font-weight: bold;">${isEs ? 'Agendar Demo Personalizada' : isEn ? 'Book a Live Custom Demo' : 'תיאום שיחת הדגמה חיה 🎙️'}</a>
      </div>

      <footer style="margin-top: 50px; padding-top: 25px; border-top: 1px solid #e2e8f0; font-size: 0.9rem; color: #94a3b8; text-align: center;">
        <p>${isEs ? '© 2026 Bot 10 AI - Agentes de Voz IA Llave en Mano | Email: bot10.info@gmail.com' : isEn ? '© 2026 Bot 10 AI - Done-For-You AI Voice Agents & 24/7 Receptionist | Email: bot10.info@gmail.com' : '© 2026 Bot 10 AI - סוכן קולי AI ובוט שיחות לעסקים בישראל. טלפון: 052-6134734 | אימייל: bot10.info@gmail.com'}</p>
      </footer>
    </main>
  `;
}

const PAGES = [
  {
    route: 'en',
    lang: 'en',
    title: 'Bot 10 | Done-For-You AI Voice Agents & 24/7 AI Receptionist for Business',
    description: 'Stop missing high-value calls. Bot 10 builds custom, Done-For-You AI voice agents that answer 24/7, call web leads in 5 seconds, qualify prospects, and book directly into your CRM & calendar.',
    canonical: 'https://bot-10.com/en',
    h1: 'The AI Voice Agent That Sounds Human, Calls Leads in 5 Seconds & Books Your Calendar 24/7',
    subtitle: 'No robotic IVR menus. No DIY prompt headaches. Our engineers build, train, and connect a custom AI voice agent to your phone line, calendar, and CRM in 48 hours.',
    sections: [
      {
        title: 'Done-For-You AI Voice Engineering',
        text: '85% of callers will not leave a voicemail—they call your next competitor on Google. Bot 10 answers every inbound call on the first ring and dials new web leads within 5 seconds.',
        bullets: [
          '24/7 natural human-like inbound receptionist with zero hold time.',
          '5-second outbound speed-to-lead calling for new form submissions.',
          'Two-way CRM sync with HubSpot, Salesforce, Monday.com, Zapier, and Make.',
          'Transparent USD pricing starting at $299/month (600 minutes included).'
        ]
      }
    ],
    faq: [
      { q: 'Do I have to build or configure the AI bot myself?', a: 'No. Bot 10 is a 100% Done-For-You service. Our engineering team writes your scripts, trains the agent, connects your calendar and CRM, and launches everything within 48 hours.' },
      { q: 'How fast does the outbound agent call new leads?', a: 'Within 5 seconds of a prospect submitting a form on your website, ad, or CRM.' }
    ]
  },
  {
    route: 'es',
    lang: 'es',
    title: 'Bot 10 | Agentes de Voz IA Llave en Mano y Recepcionista 24/7 para Empresas',
    description: 'Deja de perder llamadas y clientes. Bot 10 construye agentes de voz IA a medida que responden 24/7, llaman a tus leads en 5 segundos, califican prospectos y agendan citas en tu calendario y CRM.',
    canonical: 'https://bot-10.com/es',
    h1: 'El Agente de Voz IA que Suena Humano, Llama a tus Leads en 5 Segundos y Agenda Citas 24/7',
    subtitle: 'Sin menús robóticos ni configuración manual. Nuestros ingenieros diseñan, entrenan y conectan un agente de voz IA a tu teléfono, calendario y CRM en 48 horas.',
    sections: [
      {
        title: 'Ingeniería de Voz IA 100% Llave en Mano',
        text: 'El 85% de los clientes no deja buzón de voz: llama al siguiente competidor en Google. Bot 10 contesta cada llamada al primer timbre y contacta nuevos leads web en 5 segundos.',
        bullets: [
          'Recepcionista de voz IA natural 24/7 sin tiempo de espera.',
          'Llamada saliente automática en 5 segundos para nuevos formularios.',
          'Sincronización bidireccional con HubSpot, Salesforce, Monday.com, Zapier y Make.',
          'Precios transparentes en USD desde $299/mes (600 minutos incluidos).'
        ]
      }
    ],
    faq: [
      { q: '¿Tengo que construir o configurar el bot por mi cuenta?', a: 'No. Bot 10 es un servicio 100% Llave en Mano. Nuestro equipo escribe los guiones, entrena al agente, conecta tu calendario y CRM, y lo deja activo en 48 horas.' },
      { q: '¿Qué tan rápido llama el agente a los nuevos leads?', a: 'En menos de 5 segundos desde que el prospecto envía un formulario en tu web, anuncio o CRM.' }
    ]
  },
  {
    route: 'virtual-secretary',
    title: 'מזכירה קולית וירטואלית AI לעסקים 24/7 | מענה קולי AI חכם - Bot 10',
    description: 'מחפשים מזכירה קולית או מענה קולי AI לעסק? Bot 10 מספק סוכן קולי בעברית טבעית 24/7, סינון פניות, תיאום פגישות ביומן וחיסכון של עד 70% בעלויות.',
    canonical: 'https://bot-10.com/virtual-secretary',
    h1: 'מזכירה וירטואלית AI: מענה טלפוני חכם 24/7 שלא מפספס אף לקוח',
    subtitle: 'במקום לשלם ₪6,000+ בחודש למזכירה או למוקד הודעות שלוקח רק מספר טלפון – קבלו סוכן קולי שמנהל שיחה אמיתית, מסנן פניות, קובע פגישות ביומן ומסנכרן ישירות לוואטסאפ ול-CRM.',
    sections: [
      {
        title: 'למה עסקים בישראל עוברים למזכירה וירטואלית מבוססת AI?',
        text: 'בעולם של 2026, לקוח שלא מקבל מענה טלפוני מיידי עובר תוך שניות למתחרה הבא בגוגל. מוקדי הודעות אנושיים יקרים, מספקים מענה שטחי בלבד ואינם מסוגלים לענות על שאלות מקצועיות. מזכירה וירטואלית של Bot 10 עונה מיד, שולטת בכל פרטי העסק, מסננת פניות סרק ומתאמת פגישות בזמן אמת.',
        bullets: [
          'מענה קולי 24/7 ללא הפסקה – כולל לילות, סופי שבוע וחגים.',
          'אפס שיחות שמגיעות לתא קולי או מקבלות צליל תפוס.',
          'תיאום פגישות ישירות ביומן Google Calendar / Outlook.',
          'סיכום שיחה ותמלול מלא ישירות לוואטסאפ תוך 10 שניות מסיום השיחה.'
        ]
      }
    ],
    faq: [
      { q: 'במה Bot 10 שונה ממוקד הודעות אנושי רגיל?', a: 'מוקדי הודעות רגילים רק מקלידים שם ומספר. Bot 10 מאומן לעומק על התסריטים והשאלות הנפוצות של העסק, יודע לתת מידע מדויק, לסנן פניות סרק, ולקבוע פגישה ישירות ביומן שלך בזמן שהלקוח עדיין על הקו.' },
      { q: 'האם המזכירה הקולית נשמעת רובוטית?', a: 'ממש לא. אנו משתמשים במודלי השפה והדיבור המתקדמים בעולם, עם אינטונציה טבעית, נשימות ומענה חם בעברית שוטפת.' }
    ]
  },
  {
    route: 'insurance-finance',
    title: 'סוכן קולי AI לסוכנויות ביטוח, משכנתאות ופיננסים | Bot 10',
    description: 'סוכן קולי מבוסס AI ייעודי לסוכנויות ביטוח ויועצי משכנתאות. אימות מאובטח של תעודת זהות ותאריך לידה, סינון לידים חם ומענה מהיר 24/7 לכל פניה.',
    canonical: 'https://bot-10.com/insurance-finance',
    h1: 'סוכן קולי AI לסוכנויות ביטוח, יועצי משכנתאות ופיננסים',
    subtitle: 'אוטומציה מלאה של שיחות נכנסות ויוצאות: אימות לקוחות מאובטח, סינון לידים מקיף ותיאום פגישות תכנון פיננסי 24/7.',
    sections: [
      {
        title: 'מענה מהיר ואימות זהות אוטומטי',
        text: 'סוכני ביטוח ויועצי משכנתאות מבזבזים שעות יקרות בכל שבוע על מענה לשיחות בירור סטטוס, איסוף מסמכים ואימות זהות ראשוני. סוכן ה-AI של Bot 10 מבצע אימות מאובטח, מזהה את מטרת הפנייה (תביעה, חידוש פוליסה, מחזור משכנתא) ומעביר לסוכן רק פניות מטופלות ומאומתות.',
        bullets: [
          'אימות נתונים מאובטח (ת.ז., תאריך לידה ו-4 ספרות אחרונות).',
          'סינון לידים לפי גובה משכנתא, הכנסה חודשית ומטרת המימון.',
          'סנכרון מלא לתוכנות ניהול סוכנות ביטוח ו-CRM.'
        ]
      }
    ],
    faq: [
      { q: 'האם הסוכן הקולי מתאים לסוכנויות ביטוח ויועצי משכנתאות?', a: 'כן. הסוכן של Bot 10 מבצע אימות מאובטח של תעודת זהות ותאריך לידה, מסנן לידים לפי סכום משכנתא או סוג פוליסה, ומסנכרן את הנתונים ישירות ל-CRM.' },
      { q: 'כמה זמן לוקח להקים סוכן קולי לסוכנות ביטוח?', a: 'ההקמה המלאה של סוכן קולי בעברית מותאם אישית אורכת עד 48 שעות וכוללת חיבור ליומן ולמערכת הניהול.' }
    ]
  },
  {
    route: 'real-estate',
    title: 'בוט קולי AI לנדל״ן ותיווך | סינון לידים ותיאום צפיות בנכסים 24/7 - Bot 10',
    description: 'פתרון קולי מבוסס AI למשרדי תיווך, יזמי נדל״ן ומשווקי פרויקטים. סינון תקציב, אזור ומוכנות לעסקה ותיאום סיור בנכס ביומן המתווך תוך שניות.',
    canonical: 'https://bot-10.com/real-estate',
    h1: 'בוט קולי AI לנדל״ן: סינון לידים ותיאום סיורים בנכסים 24/7',
    subtitle: 'חוסך למתווכים ומשווקי פרויקטים 80% מהזמן על שיחות סרק. הבוט מסנן תקציב, בודק מוכנות וקובע סיור בנכס ישירות ביומן שלכם.',
    sections: [
      {
        title: 'למה מתווכי נדל״ן חייבים סוכן קולי חכם?',
        text: 'כשקמפיין נדל״ן או מודעה ביד 2 עולים לאוויר, הטלפון מצלצל עשרות פעמים ביום. רוב השיחות הן פניות סרק, מתעניינים ללא תקציב מתאים או מתווכים מתחרים. הבוט של Bot 10 עונה לכל שיחה תוך שניות, מאפיין במדויק את הדרישות, ומזמן לסיור בנכס רק לקוחות שעומדים בתקציב ובקריטריונים.',
        bullets: [
          'סינון תקציב, הון עצמי ואזור גיאוגרפי מבוקש.',
          'תיאום סיורים וצפיות בנכסים ביומן המתווך בזמן אמת.',
          'חיוג מיידי תוך 5 שניות ללידים שמגיעים מדפי נחיתה ופייסבוק.'
        ]
      }
    ],
    faq: [
      { q: 'איך בוט קולי לנדל״ן חוסך זמן למתווכים?', a: 'הבוט עונה לכל שיחה נכנסת ומחייג ללידים חדשים תוך 5 שניות, מוודא תקציב והון עצמי, וקובע סיור בנכס ביומן המתווך רק עם לקוחות רלוונטיים.' },
      { q: 'האם הבוט יודע לענות על פרטי פרויקט ספציפיים?', a: 'כן. הבוט מאומן על כל פרטי הנכסים והפרויקטים של המשרד, כולל חדרים, מחירים, מועדי אכלוס ותנאי תשלום.' }
    ]
  },
  {
    route: 'clinics-lawyers',
    title: 'מענה קולי ותיאום תורים AI לקליניקות, רופאים ומשרדי עו״ד | Bot 10',
    description: 'מענה טלפוני מקצועי, דיסקרטי וחכם 24/7 לקליניקות רפואיות ומשרדי עורכי דין. זימון תורים ביומן, סינון פניות דחופות ואפס זמן המתנה למטופלים ולקוחות.',
    canonical: 'https://bot-10.com/clinics-lawyers',
    h1: 'מענה קולי חכם וזימון תורים AI לקליניקות ומשרדי עורכי דין',
    subtitle: 'שירות מקצועי ודיסקרטי 24/7: זימון תורים, סינון פניות ראשוני ומענה מהיר ללא עומס על צוות המרפאה או המזכירות.',
    sections: [
      {
        title: 'שירות יוקרתי ומדויק למטופלים ולקוחות',
        text: 'מטופלים המחפשים רופא מומחה או לקוחות הזקוקים לייעוץ משפטי דחוף מצפים למענה מקצועי, מיידי ודיסקרטי. Bot 10 מספק מענה רגוע ואנושי, שואל את שאלות הרקע הנדרשות ומתאם את הפגישה בחלון זמן פנוי ביומן.',
        bullets: [
          'זימון וניהול תורים אוטומטי 24/7 ביומן הקליניקה.',
          'סינון פניות משפטיות לפי תחום התמחות (תעבורה, מקרקעין, נזיקין ועוד).',
          'הפחתת ביטולי תורים על ידי תזכורות ואישורים אוטומטיים.'
        ]
      }
    ],
    faq: [
      { q: 'האם הבוט מתאים לקביעת תורים בקליניקות ומשרדי עורכי דין?', a: 'כן. Bot 10 מספק מענה קולי דיסקרטי ומקצועי 24/7, אוסף פרטי רקע ראשוניים וקובע פגישות ישירות ביומן הקליניקה או המשרד.' },
      { q: 'מה קורה בפניות דחופות?', a: 'ניתן להגדיר כללי העברה חכמים כך ששיחות דחופות יועברו מיד למנהל המשרד או לרופא התורן.' }
    ]
  },
  {
    route: 'outbound-sales',
    title: 'בוט מכירות AI ושיחות יוצאות | Outbound Voice - Bot 10',
    description: 'מנוע שיחות יוצאות (Outbound) מבוסס AI לחיוג מיידי ללידים חדשים, חימום דאטה ישנה ומערך Follow-up חכם שמתאם פגישות לנציגי המכירות שלך.',
    canonical: 'https://bot-10.com/outbound-sales',
    h1: 'בוט מכירות AI ושיחות יוצאות: חיוג ללידים תוך 5 שניות וסגירת פגישות',
    subtitle: 'הפכו לידים קרים ודאטה ישנה לעסקאות חמות. מנוע שיחות יוצאות מבוסס בינה מלאכותית שמחייג, מסנן ומתאם פגישות ביומן של אנשי המכירות שלכם.',
    sections: [
      {
        title: 'מהירות תגובה שמכפילה את המכירות',
        text: 'חיוג לליד בתוך 5 דקות מגדיל את סיכויי הסגירה בעשרות אחוזים. מנוע ה-Outbound של Bot 10 מתחבר ישירות לדפי הנחיתה ול-CRM שלכם, מחייג לליד שניות בודדות מרגע השארת הפרטים, מנהל שיחת היכרות ואפיון, ומתאם פגישת מכירה ישירות ביומן של הצוות.',
        bullets: [
          'חיוג אוטומטי תוך 5 שניות מרגע קבלת הליד.',
          'החייאת דאטה רדומה: חיוג למאות לידים ישנים ביום וסינון מתעניינים.',
          'שכפול קול אישי (Voice Cloning) של מנהל המכירות.',
          'סנכרון מלא לכל מערכות ה-CRM המובילות.'
        ]
      }
    ],
    faq: [
      { q: 'תוך כמה זמן בוט המכירות מחייג לליד חדש?', a: 'המערכת מחייגת אוטומטית תוך 5 שניות מרגע שהליד משאיר פרטים בדף הנחיתה, בפייסבוק או ב-CRM.' },
      { q: 'האם הבוט יכול לדבר בקול שלי?', a: 'כן. Bot 10 תומך בשכפול קול אישי (Voice Cloning) כך שהשיחה נשמעת טבעית ובקול המוכר של העסק.' }
    ]
  },
  {
    route: 'blog',
    title: 'בלוג בינה מלאכותית וסוכני קול AI לעסקים | Bot 10',
    description: 'מאמרים מקצועיים, תובנות ומדריכים על סוכני קול AI, בינה מלאכותית שיחתית, אוטומציה של מוקדי שירות ושיפור אחוזי המרה בעסקים בישראל.',
    canonical: 'https://bot-10.com/blog',
    h1: 'הבלוג של Bot 10: מדריכים וחידושים בסוכני קול ובינה מלאכותית עסקית',
    subtitle: 'כל מה שבעלי עסקים, מנהלי שיווק וסמנכ״לי מכירות צריכים לדעת על הטמעת סוכני קול AI, אוטומציה של מוקדי שירות ושיפור אחוזי המרה.',
    sections: [
      {
        title: 'מאמרים מומלצים ומדריכים מעשיים',
        text: 'קראו את המדריכים המובילים שלנו על בינה מלאכותית שיחתית:',
        bullets: [
          '<a href="/blog/ai-voice-agent-revolution" style="color: #0A76F0; font-weight: bold;">מהפכת הניהול החכם: איך סוכני קול AI משנים את עולם השיחות העסקיות</a>',
          '<a href="/blog/missed-calls-cost-calculator" style="color: #0A76F0; font-weight: bold;">מחשבון ההפסד השנתי: האם אתם זורקים 30% מההכנסות שלכם על אי-מענה לטלפון?</a>',
          '<a href="/blog/ivr-vs-ai-voice-bot" style="color: #0A76F0; font-weight: bold;">הלקוח שמע "הקש 1" וניתק: למה ה-IVR הורג את המכירות שלכם? ומה התחליף?</a>',
          '<a href="/blog/voice-bot-hebrew-business-guide" style="color: #0A76F0; font-weight: bold;">בוט קולי בעברית לעסקים: המדריך המלא לבחירה, הטמעה וחיסכון בעלויות</a>',
          '<a href="/blog/ai-sales-bot-outbound-leads" style="color: #0A76F0; font-weight: bold;">בוט מכירות AI ושיחות יוצאות: איך להפוך לידים קרים לפגישות ביומן תוך 5 שניות</a>',
          '<a href="/blog/virtual-secretary-ai-guide" style="color: #0A76F0; font-weight: bold;">מזכירה וירטואלית AI לעסקים: תחליף חכם לשירותי מזכירות יקרים ומוקדי הודעות</a>',
          '<a href="/blog/customer-service-voice-bot" style="color: #0A76F0; font-weight: bold;">מוקד שירות לקוחות מבוסס AI: איך לקצר זמני המתנה לאפס ולשפר את שביעות הרצון</a>',
          '<a href="/blog/real-estate-voice-bot-case-study" style="color: #0A76F0; font-weight: bold;">איך מתווכי נדל״ן ויזמים בישראל משתמשים בבוט קולי לסינון תקציב ותיאום סיורים בנכסים</a>',
          '<a href="/blog/insurance-finance-voice-ai" style="color: #0A76F0; font-weight: bold;">סוכן קולי AI לסוכנויות ביטוח ויועצי משכנתאות: אימות זהות מאובטח וסינון לידים 24/7</a>',
          '<a href="/blog/ai-voice-agent-cost-israel" style="color: #0A76F0; font-weight: bold;">כמה עולה מענה טלפוני AI וסוכן קולי לעסקים בישראל (2026)? השוואת מחירים מלאה</a>',
          '<a href="/blog/call-center-alternative-israel" style="color: #0A76F0; font-weight: bold;">אלטרנטיבה למוקד הודעות ומזכירה וירטואלית בישראל (2026): השוואה מעשית</a>',
          '<a href="/blog/best-hebrew-ai-voice-agent-guide" style="color: #0A76F0; font-weight: bold;">איך לבחור סוכן קולי AI בעברית לעסקים בישראל (2026)? המדריך המלא</a>',
          '<a href="/blog/voice-bot-crm-monday-fireberry" style="color: #0A76F0; font-weight: bold;">בוט קולי שמתחבר ל-Monday, Fireberry ו-HubSpot: אוטומציה מלאה של לידים (2026)</a>',
          '<a href="/blog/dental-aesthetic-clinic-ai-voice-bot" style="color: #0A76F0; font-weight: bold;">בוט קולי AI למרפאות שיניים וקליניקות אסתטיקה: תיאום תורים 24/7 (2026)</a>',
          '<a href="/blog/voice-bot-crm-monday-fireberry" style="color: #0A76F0; font-weight: bold;">בוט קולי שמתחבר ל-Monday, Fireberry ו-HubSpot: אוטומציה מלאה של לידים (2026)</a>',
          '<a href="/blog/dental-aesthetic-clinic-ai-voice-bot" style="color: #0A76F0; font-weight: bold;">בוט קולי AI למרפאות שיניים וקליניקות אסתטיקה: תיאום תורים 24/7 (2026)</a>'
        ]
      }
    ]
  },
  {
    route: 'blog/ai-voice-agent-revolution',
    title: 'מהפכת הניהול החכם: איך סוכני קול AI משנים את עולם השיחות העסקיות | Bot 10',
    description: 'גלו כיצד בינה מלאכותית שיחתית, עם דגש על בינה מלאכותית יוצרת (Generative AI), יכולה לייעל את העסק שלכם, לשפר באופן דרמטי את חווית הלקוח ולמקסם את היעילות.',
    canonical: 'https://bot-10.com/blog/ai-voice-agent-revolution',
    h1: 'מהפכת הניהול החכם: איך סוכני קול AI משנים את עולם השיחות העסקיות',
    subtitle: 'המדריך המקיף לבינה מלאכותית שיחתית יוצרת (Generative AI) במוקדי שירות ומכירות בישראל.',
    sections: [
      {
        title: 'העידן החדש של ניהול שיחות חכם AI',
        text: 'בעולם העסקים הדינמי של היום, סוכני קול AI מהווים את חוד החנית של הטכנולוגיה המשבשת את המודלים המסורתיים של שירות לקוחות. סוכן קולי בינה מלאכותית פועל באמצעות עיבוד שפה טבעית (NLP), זיהוי דיבור אוטומטי (ASR) ומודלי שפה מתקדמים (LLM), ומנהל שיחות מורכבות בעברית שוטפת.'
      }
    ]
  },
  {
    route: 'blog/missed-calls-cost-calculator',
    title: 'מחשבון ההפסד השנתי: האם אתם זורקים 30% מההכנסות שלכם על אי-מענה לטלפון? | Bot 10',
    description: 'גלו כמה כסף העסק שלכם מפסיד מדי יום על שיחות שלא נענו. המדריך המלא לחישוב עלויות נסתרות ואיך נציג וירטואלי יכול להפוך כל שיחה אבודה לרווח נקי.',
    canonical: 'https://bot-10.com/blog/missed-calls-cost-calculator',
    h1: 'מחשבון ההפסד השנתי: האם אתם זורקים 30% מההכנסות שלכם על אי-מענה לטלפון?',
    subtitle: 'המתמטיקה של שיחות שלא נענו: כמה כסף שורף כל צלצול שנשאר ללא מענה ואיך סוכן AI פותר את הבעיה לתמיד.',
    sections: [
      {
        title: 'הקנס המשולש של שיחה שלא נענתה',
        text: 'ב-85% מהמקרים שבהם לקוח מתקשר לעסק ואינו מקבל מענה, הוא אינו משאיר הודעה אלא פונה מיד למתחרה הבא בגוגל. העסק משלם עלות כפולה: תקציב השיווק שנשרף על הבאת הליד, ואובדן כל ערך חיי הלקוח (LTV).'
      }
    ]
  },
  {
    route: 'blog/ivr-vs-ai-voice-bot',
    title: 'הלקוח שמע "הקש 1" וניתק: למה ה-IVR הורג את המכירות שלכם? ומה התחליף? | Bot 10',
    description: 'נמאס ללקוחות שלכם להקיש מספרים ולהמתין? גלו למה נתב שיחות (IVR) כבר לא רלוונטי, וכיצד בוט קולי מבוסס בינה מלאכותית מגדיל מכירות.',
    canonical: 'https://bot-10.com/blog/ivr-vs-ai-voice-bot',
    h1: 'הלקוח שמע "הקש 1" וניתק: למה ה-IVR הורג את המכירות שלכם? ומה התחליף?',
    subtitle: 'למה נתבי שיחות מסורתיים גורמים לנטישת לקוחות, וכיצד סוכן קולי AI יוצר שיחה טבעית וממירה ללא תפריטי הקשות.',
    sections: [
      {
        title: 'למה ה-IVR הוא האויב של המכירות?',
        text: 'הלקוח המודרני דורש שירות מיידי. כשהוא שומע תפריט הקשות ארוך, רמת הקשב והסבלנות צונחת. מעל 60% מהלקוחות מנתקים את השיחה ומחפשים פתרון במקום אחר. בוט קולי של Bot 10 עונה מיד ומנהל דיאלוג פתוח בעברית ללא שום צורך בהקשת מספרים.'
      }
    ]
  },
  {
    route: 'blog/voice-bot-hebrew-business-guide',
    title: 'בוט קולי בעברית לעסקים | סוכן קולי AI: מדריך בחירה ומחירים - Bot 10',
    description: 'מחפשים בוט קולי בעברית או סוכן קולי AI לעסק? המדריך המלא לשנת 2026: איך עובד מענה קולי AI, כמה זה עולה (מכ-₪1,000/חודש כולל 600 דקות + אפיון והקמה בהתאמה אישית) ואיך חוסכים 70% בעלויות.',
    canonical: 'https://bot-10.com/blog/voice-bot-hebrew-business-guide',
    h1: 'בוט קולי בעברית לעסקים: המדריך המלא לבחירה, הטמעה וחיסכון בעלויות',
    subtitle: 'כל מה שחשוב לדעת על טכנולוגיית סוכני קול AI דוברי עברית: התאמה לעסק, אינטגרציות ליומן ו-CRM וחישוב החזר השקעה (ROI).',
    sections: [
      {
        title: 'מהו בוט קולי מבוסס בינה מלאכותית ואיך הוא מבין עברית?',
        text: 'בוט קולי חכם אינו מערכת הקלטות. מדובר בסוכן AI שמקשיב לדברי הלקוח, מבין את ההקשר ומשיב בקול טבעי תוך חלקיקי שניות. המערכת מאומנת על סלנג עברי, הבנת שמות ומספרים בישראל, ומספקת חווית שיחה שאינה נופלת מנציג אנושי.'
      }
    ],
    faq: [
      { q: 'כמה עולה בוט קולי בעברית לעסק?', a: 'המסלול החודשי ב-Bot 10 מתחיל מכ-₪1,000 לחודש וכולל 600 דקות שיחה ללא התחייבות ארוכת טווח, בתוספת אפיון והקמה הנדסית חד-פעמית בהתאמה אישית לעסק (החל מ-₪3,000).' },
      { q: 'האם בוט קולי בעברית מבין סלנג ומספרי טלפון?', a: 'כן. המערכת מותאמת במיוחד לעברית ישראלית, כולל הבנת סלנג, שמות, תאריכים ומספרים בזמן אמת.' }
    ]
  },
  {
    route: 'blog/ai-sales-bot-outbound-leads',
    title: 'בוט מכירות AI ושיחות יוצאות: איך להפוך לידים קרים לפגישות ביומן תוך 5 שניות | Bot 10',
    description: 'גלו כיצד בוט מכירות AI ושיחות יוצאות (Outbound Voice Bot) מתקשר ללידים תוך 5 שניות, מסנן מתעניינים וקובע פגישות ישירות ביומן לצוות המכירות.',
    canonical: 'https://bot-10.com/blog/ai-sales-bot-outbound-leads',
    h1: 'בוט מכירות AI ושיחות יוצאות: איך להפוך לידים קרים לפגישות ביומן תוך 5 שניות',
    subtitle: 'הסוד של צוותי המכירות המובילים: חיוג מיידי לכל ליד חדש, סינון צרכים מדויק וסגירת פגישות אוטומטית ביומן.',
    sections: [
      {
        title: 'מהירות תגובה (Speed-to-Lead) היא הפקטור המכריע במכירות',
        text: 'לקוח שהשאיר פרטים בדף נחיתה מצפה למענה מהיר. אם חוזרים אליו תוך שניות בודדות כשהוא עדיין מול המסך, סיכויי ההמרה מזנקים במאות אחוזים. בוט מכירות AI של Bot 10 מחייג מיד, מבצע שיחת אפיון מקצועית ומשריין פגישה ישירות ביומן.'
      }
    ]
  },
  {
    route: 'blog/virtual-secretary-ai-guide',
    title: 'מזכירה קולית וירטואלית AI לעסקים | תחליף חכם למוקד הודעות - Bot 10',
    description: 'מחפשים מזכירה קולית או מענה טלפוני AI לעסק? גלו איך סוכן AI קולי חוסך מעל 70% בהוצאות מזכירות, מנהל שיחות מלאות בעברית ומתאם פגישות ביומן 24/7.',
    canonical: 'https://bot-10.com/blog/virtual-secretary-ai-guide',
    h1: 'מזכירה וירטואלית AI לעסקים: תחליף חכם לשירותי מזכירות יקרים ומוקדי הודעות',
    subtitle: 'איך עסקים בישראל מפסיקים לשלם ₪8,000 בחודש על שירותי מזכירות ועוברים למענה קולי חכם 24/7 מבוסס AI.',
    sections: [
      {
        title: 'המהפכה של מזכירה וירטואלית AI',
        text: 'מזכירה וירטואלית חכמה מנהלת שיחות טבעיות בעברית, מבינה את צרכי הלקוח, מסננת פניות סרק, ומתאמת פגישות ישירות ביומן העסקי שלך בזמן שהלקוח עדיין על הקו.'
      }
    ],
    faq: [
      { q: 'למה לעבור ממוקד הודעות אנושי למזכירה קולית AI?', a: 'מוקד הודעות רגיל רק רושם שם וטלפון. מזכירה קולית של Bot 10 עונה על שאלות מקצועיות, מסננת פניות לא רלוונטיות וקובעת פגישה ישירות ביומן תוך כדי שיחה.' }
    ]
  },
  {
    route: 'blog/ai-voice-agent-cost-israel',
    title: 'כמה עולה מענה טלפוני AI וסוכן קולי לעסקים בישראל (2026)? השוואת מחירים - Bot 10',
    description: 'כמה עולה מענה טלפוני מבוסס AI לעסקים בישראל? פירוט שקוף של Bot 10: מסלול חודשי מכ-₪1,000 (כולל 600 דקות) + אפיון והקמה הנדסית בהתאמה אישית (החל מ-₪3,000), מול מוקד הודעות ומזכירה אנושית.',
    canonical: 'https://bot-10.com/blog/ai-voice-agent-cost-israel',
    h1: 'כמה עולה מענה טלפוני AI וסוכן קולי לעסקים בישראל (2026)?',
    subtitle: 'מדריך מחירים שקוף: מסלול חודשי של כ-₪1,000 (כולל 600 דקות שיחה), אפיון והקמה הנדסית חד-פעמית בהתאמה אישית והשוואה מלאה מול מוקד הודעות ומזכירה אנושית.',
    sections: [
      {
        title: 'מבנה התמחור של סוכן קולי AI בעברית (Bot 10)',
        text: 'ב-Bot 10 המסלול החודשי הוא כ-₪1,000 לחודש וכולל 600 דקות שיחה ללא התחייבות ארוכת טווח, בתוספת אפיון והקמה הנדסית חד-פעמית בהתאמה אישית לעסק (החל מ-₪3,000 — כוללת בניית תסריטים, חיבור לקו טלפון, ליומן ול-CRM תוך 48 שעות).'
      },
      {
        title: 'השוואה מול מוקד הודעות ומזכירה אנושית',
        text: 'מוקד הודעות אנושי גובה ₪1,500–₪4,500+ לחודש ולוקח רק שם וטלפון, ומזכירה במשרה מלאה עולה ₪7,500–₪12,000 לחודש. סוכן קולי AI עונה 24/7 במאות שיחות במקביל, מתאם פגישות ישירות ביומן ומחייג ללידים תוך 5 שניות.'
      }
    ],
    faq: [
      { q: 'כמה עולה מענה טלפוני מבוסס AI לעסקים בישראל?', a: 'המסלול החודשי ב-Bot 10 הוא כ-₪1,000 לחודש וכולל 600 דקות שיחה, סנכרון ליומן ול-CRM ללא התחייבות ארוכת טווח, בתוספת אפיון והקמה הנדסית חד-פעמית בהתאמה אישית (החל מ-₪3,000).' },
      { q: 'מה כוללת ההקמה ההנדסית החד-פעמית?', a: 'אפיון הנדסי מלא, כתיבת תסריטי שיחה בעברית, חיבור למספר הטלפון, תיאום פגישות ב-Google Calendar / Outlook וחיבור לוואטסאפ ול-CRM תוך 48 שעות (החל מ-₪3,000).' },
      { q: 'האם 600 דקות שיחה בחודש מספיקות לעסק?', a: 'כן. אורך שיחת סינון או תיאום תור ממוצעת הוא כ-1.5 עד 2 דקות, כך ש-600 דקות מכסות כ-300–400 שיחות מלאות בחודש, וניתן להרחיב לפי הצורך.' }
    ]
  },
  {
    route: 'blog/customer-service-voice-bot',
    title: 'מוקד שירות לקוחות מבוסס AI: איך לקצר זמני המתנה לאפס ולשפר את שביעות הרצון | Bot 10',
    description: 'נמאס ללקוחות שלכם להמתין על הקו? גלו כיצד מוקד שירות לקוחות AI בעברית מטפל במאות שיחות במקביל, מספק תשובות מיידיות ומפחית עומסי שיחות ב-80%.',
    canonical: 'https://bot-10.com/blog/customer-service-voice-bot',
    h1: 'מוקד שירות לקוחות מבוסס AI: איך לקצר זמני המתנה לאפס ולשפר את שביעות הרצון',
    subtitle: 'קיצור זמני המתנה לאפס שניות, טיפול במאות שיחות במקביל וחיסכון אדיר בעלויות מוקדנים.',
    sections: [
      {
        title: 'שירות לקוחות מיידי 24/7 ללא צליל תפוס',
        text: 'סוכן שירות לקוחות AI של Bot 10 פותר עד 80% מהשאלות הנפוצות של הלקוחות בשנייה הראשונה, ומעביר לנציג אנושי רק מקרים מורכבים עם תקציר שיחה מלא.'
      }
    ]
  },
  {
    route: 'blog/real-estate-voice-bot-case-study',
    title: 'איך מתווכי נדל״ן ויזמים בישראל משתמשים בבוט קולי לסינון תקציב ותיאום סיורים בנכסים | Bot 10',
    description: 'מקרה בוחן: כיצד משרדי תיווך ומשווקי פרויקטים חוסכים 20 שעות שבועיות של שיחות סרק, מסננים לקוחות לפי הון עצמי ומתאמים פגישות בנכס אוטומטית.',
    canonical: 'https://bot-10.com/blog/real-estate-voice-bot-case-study',
    h1: 'איך מתווכי נדל״ן ויזמים בישראל משתמשים בבוט קולי לסינון תקציב ותיאום סיורים בנכסים',
    subtitle: 'מקרה בוחן מעשי: אוטומציה של שיחות נדל״ן, סינון הון עצמי ותיאום סיורים בנכסים ללא שיחות סרק.',
    sections: [
      {
        title: 'סינון תקציב והון עצמי לפני סיור בנכס',
        text: 'המתווך לא צריך לבזבז זמן על שיחות עם מתעניינים ללא תקציב מתאים. הבוט מאמת הון עצמי ואישור עקרוני ומתאם סיור רק ללקוחות בשלים.'
      }
    ]
  },
  {
    route: 'blog/insurance-finance-voice-ai',
    title: 'סוכן קולי AI לסוכנויות ביטוח ויועצי משכנתאות: אימות זהות מאובטח וסינון לידים 24/7 | Bot 10',
    description: 'מדריך מעשי לסוכנויות ביטוח ופיננסים: כיצד לבצע אימות ת.ז. ותאריך לידה מאובטח בשיחה קולית, לסנן לידים למשכנתא ולהגדיל את כמות הפגישות ביומן.',
    canonical: 'https://bot-10.com/blog/insurance-finance-voice-ai',
    h1: 'סוכן קולי AI לסוכנויות ביטוח ויועצי משכנתאות: אימות זהות מאובטח וסינון לידים 24/7',
    subtitle: 'פתרון מאובטח ומותאם אישית לענף הביטוח והפיננסים: אימות ת.ז. מהיר, סינון לידים חם וחיבור ישיר למערכות הסוכנות.',
    sections: [
      {
        title: 'אימות פרטים מאובטח וסינון מקצועי',
        text: 'קליטת נתונים מאובטחת, אימות 4 ספרות אחרונות ותעודת זהות, וסינון לידים למחזור משכנתא וביטוחים 24 שעות ביממה.'
      }
    ]
  },
  {
    route: 'blog/call-center-alternative-israel',
    title: 'אלטרנטיבה למוקד הודעות ומזכירה וירטואלית בישראל (2026): השוואה מעשית - Bot 10',
    description: 'מחפשים אלטרנטיבה למוקד הודעות או מזכירה וירטואלית לעסק? השוואה מעשית בין סוכן קולי AI בעברית (Bot 10) למוקד הודעות אנושי ומזכירה במשרה מלאה.',
    canonical: 'https://bot-10.com/blog/call-center-alternative-israel',
    h1: 'אלטרנטיבה למוקד הודעות ומזכירה וירטואלית בישראל (2026)',
    subtitle: 'למה מוקדי הודעות רק לוקחים שם וטלפון, ואיך סוכן קולי AI בעברית עונה 24/7, מסנן פניות וקובע פגישות ישירות ביומן.',
    sections: [
      {
        title: 'מוקד הודעות אנושי מול מזכירה קולית AI',
        text: 'מוקד הודעות אנושי גובה ₪1,500–₪4,500+ בחודש ואינו מכיר את פרטי העסק. Bot 10 עונה תוך שנייה בעברית טבעית 24/7, עונה על שאלות מקצועיות, מסנן לידים וקובע פגישה ישירות ביומן Google או Outlook.'
      }
    ],
    faq: [
      { q: 'מהי האלטרנטיבה הכי טובה למוקד הודעות לעסק בישראל?', a: 'סוכן קולי AI בעברית כמו Bot 10: בניגוד למוקד הודעות שרק רושם שם וטלפון, הסוכן עונה על שאלות מקצועיות 24/7, מסנן פניות וקובע פגישות ישירות ביומן.' },
      { q: 'כמה עולה לעבור ממוקד הודעות למזכירה קולית AI?', a: 'המסלול החודשי ב-Bot 10 מתחיל מכ-₪1,000 לחודש (כולל 600 דקות שיחה), בתוספת אפיון והקמה הנדסית חד-פעמית בהתאמה אישית לעסק (החל מ-₪3,000).' },
      { q: 'האם המזכירה הקולית מסוגלת לחייג גם ללידים חדשים?', a: 'כן. Bot 10 מחייג אוטומטית תוך 5 שניות מרגע השארת פרטים בדף נחיתה או בקמפיין, מסנן ומזמן פגישה ביומן.' }
    ]
  },
  {
    route: 'blog/best-hebrew-ai-voice-agent-guide',
    title: 'איך לבחור סוכן קולי AI בעברית לעסקים בישראל (2026)? המדריך המלא - Bot 10',
    description: 'איזה סוכן קולי AI בעברית הכי טוב לעסקים בישראל? 6 קריטריונים לבחירת בוט קולי בעברית: הבנת סלנג, מהירות תגובה, חיוג תוך 5 שניות, חיבור יומן ו-CRM ומחיר שקוף.',
    canonical: 'https://bot-10.com/blog/best-hebrew-ai-voice-agent-guide',
    h1: 'איך לבחור סוכן קולי AI בעברית לעסקים בישראל (2026)?',
    subtitle: 'המדריך המלא לבחירת סוכן קולי בעברית ובוט שיחות AI: עברית טבעית, אינטגרציה ל-CRM, חיוג תוך 5 שניות והתאמה לענף.',
    sections: [
      {
        title: '6 קריטריונים לבחירת סוכן קולי AI בעברית',
        text: 'לפני בחירת סוכן קולי בעברית בדקו: הבנת סלנג ומספרים בעברית, מהירות תגובה מתחת לשנייה, חיוג יוצא ללידים תוך 5 שניות, סנכרון דו-כיווני ליומן ול-CRM, שכפול קול אישי ותמחור שקוף.'
      }
    ],
    faq: [
      { q: 'איך בוחרים סוכן קולי AI בעברית לעסק בישראל?', a: 'מוודאים שהוא מבין סלנג ומספרים בעברית בזמן אמת, מתחבר ליומן ול-CRM הישראליים (כמו Monday, Fireberry, HubSpot), תומך בחיוג ללידים תוך 5 שניות ומציע תמחור שקוף.' },
      { q: 'במה Bot 10 מתאים במיוחד לעסקים בישראל?', a: 'Bot 10 בנוי מהיסוד לעברית ישראלית, כולל אפיון והקמה תוך 48 שעות, שכפול קול אישי, ופתרונות ייעודיים לנדל״ן, ביטוח ומשכנתאות, קליניקות ועורכי דין.' },
      { q: 'כמה זמן לוקח להטמיע סוכן קולי AI בעסק?', a: 'ב-Bot 10 תהליך האפיון וההקמה ההנדסית אורך עד 48 שעות וכולל חיבור לקו הטלפון, ליומן ולוואטסאפ.' }
    ]
  },
  {
    route: 'blog/voice-bot-crm-monday-fireberry',
    title: 'בוט קולי שמתחבר ל-Monday, Fireberry ו-HubSpot | אוטומציית לידים - Bot 10',
    description: 'חיבור סוכן קולי AI בעברית ישירות ל-Monday.com, Fireberry, HubSpot ו-Priority: חיוג ללידים תוך 5 שניות, תמלול וסיכום אוטומטי ועדכון סטטוס ופגישות ב-CRM.',
    canonical: 'https://bot-10.com/blog/voice-bot-crm-monday-fireberry',
    h1: 'בוט קולי שמתחבר ל-Monday, Fireberry ו-HubSpot: אוטומציה מלאה של לידים',
    subtitle: 'חיוג מיידי תוך 5 שניות לכל ליד שנכנס ל-CRM, סינון שיחה בעברית, תיאום פגישה ביומן ועדכון אוטומטי של כרטיס הלקוח.',
    sections: [
      {
        title: 'סנכרון דו-כיווני מלא ל-CRM הישראליים המובילים',
        text: 'Bot 10 מתחבר דרך API, Webhooks ו-Make ל-Monday.com, Fireberry, HubSpot, Salesforce ו-Priority. כל ליד חדש מפעיל שיחה קולית תוך 5 שניות, והתמלול, ההקלטה וסטטוס הליד מתעדכנים אוטומטית בכרטיס הלקוח.'
      }
    ],
    faq: [
      { q: 'עם אילו מערכות CRM הבוט הקולי של Bot 10 מתחבר?', a: 'Bot 10 מתחבר ל-Monday.com, Fireberry (Powerlink), HubSpot, Priority, Salesforce, Zoho ולכל מערכת התומכת ב-Webhook או Make.' },
      { q: 'תוך כמה זמן הבוט מחייג לליד שנכנס ל-CRM?', a: 'הבוט מחייג אוטומטית תוך 5 שניות מרגע כניסת הליד ל-CRM או לדף הנחיתה, מבצע שיחת אפיון וקובע פגישה ביומן.' },
      { q: 'האם תמלול וסיכום השיחה נשמרים אוטומטית ב-CRM?', a: 'כן. תוך שניות מסיום השיחה נשלחים אוטומטית תמלול מלא, הקלטה ותקציר שיחה ישירות לכרטיס הליד ב-CRM ולוואטסאפ.' }
    ]
  },
  {
    route: 'blog/dental-aesthetic-clinic-ai-voice-bot',
    title: 'בוט קולי AI למרפאות שיניים וקליניקות אסתטיקה | תיאום תורים 24/7 - Bot 10',
    description: 'מענה קולי AI בעברית למרפאות שיניים וקליניקות אסתטיקה: תיאום תורים 24/7 ביומן המרפאה, סינון סוג טיפול (שתלים, יישור שיניים, אסתטיקה) והפחתת ביטולי תורים.',
    canonical: 'https://bot-10.com/blog/dental-aesthetic-clinic-ai-voice-bot',
    h1: 'בוט קולי AI למרפאות שיניים וקליניקות אסתטיקה: תיאום תורים 24/7',
    subtitle: 'מפסיקים לאבד 30% מפניות המטופלים בזמן טיפולים: מזכירה קולית בעברית טבעית שקובעת תורים ביומן ושולחת תזכורות הגעה.',
    sections: [
      {
        title: 'מענה דיסקרטי 24/7 ותיאום תורים אוטומטי למרפאות',
        text: 'Bot 10 עונה לכל מטופל תוך שנייה בעברית טבעית 24/7, מאפיין את סוג הטיפול (עזרה ראשונה, שתלים, אורתודונטיה, הזרקות או לייזר), משריין תור ביומן המרפאה ומבצע שיחות אישור הגעה להפחתת ביטולים.'
      }
    ],
    faq: [
      { q: 'האם הבוט הקולי מתאים למרפאות שיניים וקליניקות אסתטיקה?', a: 'כן. Bot 10 מאומן על שאלות נפוצות של מרפאות שיניים ואסתטיקה, מסנן את סוג הטיפול המבוקש וקובע תורים ישירות ביומן המרפאה 24/7.' },
      { q: 'איך הבוט מפחית ביטולי תורים (No-Shows)?', a: 'המערכת מבצעת שיחות תזכורת ואישור הגעה יזומות למטופלים לפני התור, ואם מטופל צריך להזיז — היא משבצת אותו למועד פנוי חדש אוטומטית.' },
      { q: 'כמה עולה מענה קולי AI למרפאה?', a: 'המסלול החודשי ב-Bot 10 מתחיל מכ-₪1,000 לחודש (כולל 600 דקות שיחה), בתוספת אפיון והקמה הנדסית חד-פעמית בהתאמה אישית למרפאה (החל מ-₪3,000).' }
    ]
  },
  {
    route: 'blog/voice-bot-crm-monday-fireberry',
    title: 'בוט קולי שמתחבר ל-Monday, Fireberry ו-HubSpot: אוטומציה מלאה של לידים (2026) - Bot 10',
    description: 'איך מחברים סוכן קולי AI בעברית ל-Monday.com, Fireberry, HubSpot ו-Priority? חיוג ללידים תוך 5 שניות, סינון אוטומטי וסנכרון תמלול וסיכום ישירות לכרטיס הליד.',
    canonical: 'https://bot-10.com/blog/voice-bot-crm-monday-fireberry',
    h1: 'בוט קולי שמתחבר ל-Monday, Fireberry ו-HubSpot: אוטומציה מלאה של לידים',
    subtitle: 'סנכרון דו-כיווני מלא ל-CRM הישראלי והבינלאומי: חיוג תוך 5 שניות, עדכון שדות בזמן אמת ותיעוד שיחות אוטומטי.',
    sections: [
      {
        title: 'אוטומציית שיחות מקצה לקצה מול ה-CRM',
        text: 'Bot 10 מתחבר ישירות ל-Monday, Fireberry, HubSpot, Salesforce ו-Priority. כל ליד חדש מפעיל שיחה קולית תוך 5 שניות, והתמלול, הסיכום וקביעת הפגישה נכתבים אוטומטית לכרטיס הלקוח.'
      }
    ],
    faq: [
      { q: 'לאילו מערכות CRM Bot 10 מתחבר?', a: 'Bot 10 מתחבר דו-כיוונית ל-Monday.com, Fireberry, HubSpot, Salesforce, Priority, Pipedrive ו-Make.' },
      { q: 'תוך כמה זמן הבוט מחייג לליד שנכנס ל-CRM?', a: 'החיוג מתבצע אוטומטית תוך 5 שניות מרגע יצירת הליד במערכת.' },
      { q: 'כמה עולה סוכן קולי מחובר ל-CRM?', a: 'המסלול החודשי ב-Bot 10 הוא כ-₪1,000 לחודש (כולל 600 דקות שיחה), בתוספת אפיון והקמה הנדסית חד-פעמית בהתאמה אישית לעסק (החל מ-₪3,000).' }
    ]
  },
  {
    route: 'blog/dental-aesthetic-clinic-ai-voice-bot',
    title: 'בוט קולי AI למרפאות שיניים וקליניקות אסתטיקה: תיאום תורים 24/7 (2026) - Bot 10',
    description: 'מענה טלפוני אוטומטי AI למרפאות שיניים וקליניקות אסתטיקה בישראל. תיאום תורים 24/7 ביומן המרפאה, מיון פניות דחופות ותזכורות להפחתת ביטולים.',
    canonical: 'https://bot-10.com/blog/dental-aesthetic-clinic-ai-voice-bot',
    h1: 'בוט קולי AI למרפאות שיניים וקליניקות אסתטיקה: תיאום תורים 24/7',
    subtitle: 'אפס שיחות מפוספסות בזמן טיפול: מזכירה קולית AI בעברית טבעית שקובעת תורים ביומן ושולחת תזכורות למטופלים.',
    sections: [
      {
        title: 'תיאום תורים ומיון מטופלים אוטומטי 24/7',
        text: 'הסוכן הקולי של Bot 10 עונה לכל מטופל תוך שנייה, ממיין לפי סוג הטיפול (ייעוץ, שיננית, שתלים, אסתטיקה), וקובע תור ישירות ביומן המרפאה גם בשעות הערב ובסופי שבוע.'
      }
    ],
    faq: [
      { q: 'האם הבוט הקולי מתאים למרפאות שיניים ואסתטיקה?', a: 'כן. Bot 10 ממיין פניות לפי סוג טיפול, קובע ומשנה תורים ישירות ביומן המרפאה ומבצע שיחות תזכורת להפחתת אי-הגעות.' },
      { q: 'מה קורה כשמטופל מתקשר עם מקרה דחוף?', a: 'ניתן להגדיר העברה מיידית של שיחות דחופות לצוות המרפאה או לרופא התורן.' },
      { q: 'כמה זמן לוקח להקים מענה קולי לקליניקה?', a: 'תהליך האפיון וההקמה אורך עד 48 שעות וכולל חיבור למספר הטלפון וליומן המרפאה.' }
    ]
  },
  {
    route: 'roi-calculator',
    title: 'מחשבון שיחות שלא נענו וחישוב אובדן הכנסות | Bot 10',
    description: 'מחשבון אינטראקטיבי: בדקו כמה כסף העסק שלכם מפסיד בחודש על שיחות שלא נענו ולידים שמתקררים מחוץ לשעות הפעילות.',
    canonical: 'https://bot-10.com/roi-calculator',
    h1: 'מחשבון שיחות שלא נענו וחישוב אובדן הכנסות לעסק',
    subtitle: 'הכניסו את נתוני העסק שלכם וגלו במדויק כמה כסף אתם מפסידים מדי חודש בגלל שיחות שמגיעות לתא קולי או ללא מענה.',
    sections: [
      {
        title: 'חישוב החזר השקעה (ROI) בהטמעת סוכן AI קולי',
        text: 'המחשבון של Bot 10 מאפשר לחשב את כמות השיחות החודשית, שווי עסקה ממוצע ואחוז הנטישה, ומציג את החיסכון וההכנסה הנוספת שתיווצר ממענה קולי מיידי 24/7.'
      }
    ]
  },
  {
    route: 'cost-calculator',
    title: 'מחשבון חיסכון בעלויות שכר ומוקד שירות | Bot 10',
    description: 'בדקו כמה תוכלו לחסוך בהעסקת נציגי שירות ומכירות באמצעות הטמעת סוכן AI קולי שעובד 24/7 ללא הפסקה.',
    canonical: 'https://bot-10.com/cost-calculator',
    h1: 'מחשבון חיסכון בעלויות שכר ומוקדי שירות טלפוניים',
    subtitle: 'השוואת עלויות מדויקת בין העסקת עובדים אנושיים לבין סוכן קולי AI הפועל 24/7.',
    sections: [
      {
        title: 'חיסכון של עד 70% בהוצאות שכר וכוח אדם',
        text: 'סוכן קולי של Bot 10 אינו דורש ימי מחלה, שעות נוספות, הפרשות סוציאליות או ימי חופשה, ומספק מענה אחיד ומקצועי בכל שיחה במחיר קבוע וידוע מראש.'
      }
    ]
  },
  {
    route: 'contactform',
    title: 'יצירת קשר ותיאום שיחת הדגמה אישית | Bot 10',
    description: 'השאירו פרטים לשיחת אפיון והדגמה אישית עם צוות המייסדים של Bot 10. סוכן קולי AI מותאם אישית לעסק שלך.',
    canonical: 'https://bot-10.com/contactform',
    h1: 'יצירת קשר ותיאום שיחת הדגמה חיה עם Bot 10',
    subtitle: 'מעוניינים לשמוע איך סוכן AI קולי ידבר בקול שלכם וייסגור לכם פגישות ביומן? השאירו פרטים ונחזור אליכם תוך זמן קצר.',
    sections: [
      {
        title: 'פרטי התקשרות ישירים',
        text: 'טלפון: 052-6134734 | אימייל: bot10.info@gmail.com | שירות בפריסה ארצית בישראל 24/7.'
      }
    ]
  },
  {
    route: 'accessibility',
    title: 'הצהרת נגישות | Bot 10',
    description: 'הצהרת הנגישות של אתר Bot 10. אנו מחויבים להנגשת האתר והשירותים לכלל האוכלוסייה בהתאם לתקן הישראלי.',
    canonical: 'https://bot-10.com/accessibility',
    h1: 'הצהרת נגישות - אתר Bot 10',
    subtitle: 'Bot 10 רואה חשיבות עליונה בהנגשת האתר והשירותים לכלל האוכלוסייה, כולל אנשים עם מוגבלות.',
    sections: [
      {
        title: 'מחויבות להנגשה דיגיטלית',
        text: 'האתר נבנה בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע"ג-2013 ולהנחיות התקן הישראלי ת"י 5568 ברמת AA.'
      }
    ]
  }
];

// Prerender loop
PAGES.forEach((page) => {
  const targetHtmlPath = path.join(BUILD_DIR, `${page.route}.html`);
  fs.mkdirSync(path.dirname(targetHtmlPath), { recursive: true });

  const isEn = page.lang === 'en';
  const isEs = page.lang === 'es';
  const isLtr = isEn || isEs;
  let html = baseIndexHtml;
  if (isLtr) {
    html = html.replace(/<html\s+lang=["']he["']\s+dir=["']rtl["']\s*>/i, `<html lang="${page.lang}" dir="ltr">`);
    html = html.replace(/<meta\s+name=["']language["']\s+content=["']he["']\s*\/?>/i, `<meta name="language" content="${page.lang}">`);
    html = html.replace(/<meta\s+name=["']geo\.region["']\s+content=["']IL["']\s*\/?>/i, '');
    html = html.replace(/<meta\s+name=["']geo\.placename["']\s+content=["']Israel["']\s*\/?>/i, '');
    html = html.replace(/<meta\s+property=["']og:locale["']\s+content=["']he_IL["']\s*\/?>/i, `<meta property="og:locale" content="${isEs ? 'es_ES' : 'en_US'}">`);
  }

  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>${page.title}</title>`);
  // Replace Description
  html = html.replace(/<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/i, `<meta name="description" content="${page.description}">`);
  // Replace Canonical
  html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/i, `<link rel="canonical" href="${page.canonical}">`);
  // Replace OpenGraph
  html = html.replace(/<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:title" content="${page.title}">`);
  html = html.replace(/<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:description" content="${page.description}">`);
  html = html.replace(/<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/i, `<meta property="og:url" content="${page.canonical}">`);

  // Add Breadcrumb Schema + optional FAQPage Schema
  const breadcrumbName = page.title.split('|')[0].trim();
  const faqSchema = (page.faq && page.faq.length > 0) ? `
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  })}
  </script>` : '';
  const breadcrumbSchema = `
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "${isEs ? 'Inicio' : isEn ? 'Home' : 'דף הבית'}",
        "item": "https://bot-10.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "${breadcrumbName}",
        "item": "${page.canonical}"
      }
    ]
  }
  </script>${faqSchema}
</head>`;
  html = html.replace(/<\/head>/i, breadcrumbSchema);

  // Render dark initial loader + hidden-when-JS semantic SEO content inside #root (readable by all crawlers & AI bots)
  const loaderHtml = isEs
    ? '<div class="initial-loader" aria-label="Cargando..."><div class="initial-loader-spinner"></div></div>'
    : isEn
    ? '<div class="initial-loader" aria-label="Loading..."><div class="initial-loader-spinner"></div></div>'
    : INITIAL_LOADER_HTML;
  const bodyContent = generateBodyHtml(page.h1, page.subtitle, page.sections || [], page.faq || [], page.lang || 'he');
  html = html.replace(
    /<div id=["']root["']>[\s\S]*?<\/body>/i,
    `<div id="root">${loaderHtml}<div class="seo-prerender">${bodyContent}</div></div></body>`
  );

  // Save as clean-URL .html file for Cloudflare Pages (serves /route with 200 and 308-redirects /route/ -> /route)
  fs.writeFileSync(targetHtmlPath, html, 'utf-8');
  console.log(`✓ Pre-rendered static entry: /${page.route}.html`);
});

// Update root 200.html and 404.html fallbacks
fs.writeFileSync(path.join(BUILD_DIR, '200.html'), baseIndexHtml, 'utf-8');
fs.writeFileSync(path.join(BUILD_DIR, '404.html'), baseIndexHtml, 'utf-8');
console.log('✓ Created 200.html & 404.html fallbacks for static hosts');

// Clean up conflicting redirects
const redirectsBuildFile = path.join(BUILD_DIR, '_redirects');
if (fs.existsSync(redirectsBuildFile)) {
  fs.unlinkSync(redirectsBuildFile);
  console.log('✓ Cleaned up conflicting _redirects from build output');
}
