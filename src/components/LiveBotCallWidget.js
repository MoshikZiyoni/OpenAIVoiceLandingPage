import React, { useState, useEffect } from 'react';
import {
  PhoneCall,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
  Sparkles,
  Lock,
  Zap
} from 'lucide-react';

const VOICE_API_BASE = (process.env.REACT_APP_VOICE_API_BASE || '').replace(/\/$/, '');

const validateIsraeliMobile = (val) => {
  const clean = val.replace(/[-\s]/g, '');
  return /^05\d{8}$/.test(clean);
};

export default function LiveBotCallWidget({ onOpenLeadModal }) {
  const [step, setStep] = useState(1); // 1: phone, 2: OTP, 3: calling
  const [userName, setUserName] = useState('');
  const [phone, setPhone] = useState('');
  const [normalizedPhone, setNormalizedPhone] = useState('');
  const [maskedPhone, setMaskedPhone] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resendCooldown, setResendCooldown] = useState(0);
  const [callMessage, setCallMessage] = useState('');

  useEffect(() => {
    if (resendCooldown <= 0) return undefined;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const sendOtpRequest = async () => {
    const cleanPhone = phone.replace(/[-\s]/g, '');
    if (!validateIsraeliMobile(cleanPhone)) {
      setError('אנא הזינו מספר נייד ישראלי תקין (לדוגמה: 050-1234567).');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${VOICE_API_BASE}/api/demo-call/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone_number: cleanPhone })
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 429 && data.retry_after_secs) {
          setResendCooldown(Math.min(Number(data.retry_after_secs) || 60, 600));
        }
        setError(data.error || 'לא הצלחנו לשלוח קוד אימות כרגע. נסו שוב בעוד רגע.');
        return;
      }

      setNormalizedPhone(data.phone_number || cleanPhone);
      setMaskedPhone(data.masked_phone || cleanPhone);
      setResendCooldown(Number(data.resend_cooldown_secs) || 60);
      setOtpCode('');
      setStep(2);
    } catch (err) {
      setError('שגיאת תקשורת מול שרת השיחות. בדקו את החיבור ונסו שוב.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendOtpSubmit = async (e) => {
    e.preventDefault();
    await sendOtpRequest();
  };

  const handleVerifyAndCall = async (e) => {
    e.preventDefault();
    const cleanCode = otpCode.replace(/\D/g, '');
    if (!/^\d{4,8}$/.test(cleanCode)) {
      setError('אנא הזינו קוד אימות מספרי תקין (4 עד 8 ספרות).');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await fetch(`${VOICE_API_BASE}/api/demo-call/verify-and-call`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone_number: normalizedPhone || phone.replace(/[-\s]/g, ''),
          code: cleanCode,
          user_name: userName.trim()
        })
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data.error || 'הקוד שגוי או שפג תוקפו. נסו שוב.');
        return;
      }

      setCallMessage(data.message || 'האימות הצליח! הבוט של Bot 10 מחייג אליך עכשיו...');
      setStep(3);
    } catch (err) {
      setError('שגיאת תקשורת מול שרת השיחות. בדקו את החיבור ונסו שוב.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setOtpCode('');
    setError('');
    setCallMessage('');
    setMaskedPhone('');
    setNormalizedPhone('');
  };

  const handleLeadFallback = () => {
    if (onOpenLeadModal) {
      onOpenLeadModal(step === 3 ? 'live_bot_demo_completed' : 'live_bot_demo_fallback');
    }
  };

  return (
    <section id="try-bot-live" className="live-bot-section" dir="rtl">
      <div className="live-bot-card scroll-reveal">
        <div className="live-bot-glow" aria-hidden="true" />

        <div className="live-bot-status-bar">
          <span className="live-bot-online-dot" aria-hidden="true" />
          <span>המנוע של Bot 10 אונליין עכשיו • תגובה &lt; 1 שניה • סטנדרט הבסיס של 2027</span>
        </div>

        <h2 className="live-bot-title">
          אל תאמינו למצגות — תבחנו את סטנדרט הבסיס שלנו בטלפון שלכם עכשיו
        </h2>
        <p className="live-bot-subtitle">
          לפני שמדברים על אינטגרציות, אבטחה וחיסכון למוקד — הזינו מספר נייד, אמתו בקוד SMS קצר דרך Telnyx, ותוך שניות הבוט יתקשר אליכם לשיחה חיה עם תגובה מתחת לשנייה ורגש אנושי אמיתי.
        </p>

        {/* 3-Step Progress Bar */}
        <div className="live-bot-stepper" aria-label="שלבי הפעלת שיחת הדגמה">
          <div className={`live-bot-step ${step === 1 ? 'active' : step > 1 ? 'done' : ''}`}>
            <span className="live-bot-step-num">{step > 1 ? '✓' : '1'}</span>
            <span>הזנת נייד</span>
          </div>
          <div className={`live-bot-step-line ${step > 1 ? 'filled' : ''}`} />
          <div className={`live-bot-step ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`}>
            <span className="live-bot-step-num">{step > 2 ? '✓' : '2'}</span>
            <span>קוד SMS</span>
          </div>
          <div className={`live-bot-step-line ${step > 2 ? 'filled' : ''}`} />
          <div className={`live-bot-step ${step === 3 ? 'active done' : ''}`}>
            <span className="live-bot-step-num">3</span>
            <span>הבוט מתקשר!</span>
          </div>
        </div>

        {error && (
          <div className="live-bot-error" role="alert">
            <div className="live-bot-error-row">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
            {onOpenLeadModal && (
              <button
                type="button"
                className="live-bot-fallback-link"
                onClick={handleLeadFallback}
              >
                מעדיפים שנחזור אליכם ידנית? לחצו להשארת פרטים
              </button>
            )}
          </div>
        )}

        {/* Step 1: Enter Phone & Send SMS OTP */}
        {step === 1 && (
          <form onSubmit={handleSendOtpSubmit} className="live-bot-form" noValidate>
            <div className="live-bot-fields-row">
              <div className="live-bot-field">
                <label htmlFor="live-bot-name" className="live-bot-label">
                  שם פרטי <span className="live-bot-optional">(אופציונלי)</span>
                </label>
                <input
                  id="live-bot-name"
                  type="text"
                  className="live-bot-input"
                  placeholder="לדוגמה: דני"
                  value={userName}
                  maxLength={60}
                  onChange={(e) => setUserName(e.target.value)}
                  disabled={isLoading}
                />
              </div>

              <div className="live-bot-field">
                <label htmlFor="live-bot-phone" className="live-bot-label">
                  מספר נייד ישראלי <span className="req-star">*</span>
                </label>
                <input
                  id="live-bot-phone"
                  type="tel"
                  dir="ltr"
                  inputMode="tel"
                  autoComplete="tel-national"
                  className="live-bot-input live-bot-phone-input"
                  placeholder="050-1234567"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError('');
                  }}
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="live-bot-submit-btn btn-shimmer"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <RefreshCw size={18} className="live-bot-spin" />
                  <span>שולח קוד אימות ב-SMS...</span>
                </>
              ) : (
                <>
                  <PhoneCall size={19} />
                  <span>שלח קוד אימות ב-SMS</span>
                  <ArrowLeft size={18} />
                </>
              )}
            </button>

            <div className="live-bot-security-note">
              <Lock size={14} />
              <span>אימות SMS חד-פעמי למניעת ספאם • שיחה חינמית ללא התחייבות</span>
            </div>
          </form>
        )}

        {/* Step 2: Verify OTP Code */}
        {step === 2 && (
          <form onSubmit={handleVerifyAndCall} className="live-bot-form" noValidate>
            <div className="live-bot-sent-banner">
              <ShieldCheck size={18} />
              <span>
                שלחנו קוד אימות ב-SMS למספר <strong dir="ltr">{maskedPhone || phone}</strong>
              </span>
              <button
                type="button"
                className="live-bot-change-num"
                onClick={handleReset}
                disabled={isLoading}
              >
                שנה מספר
              </button>
            </div>

            <div className="live-bot-otp-wrap">
              <label htmlFor="live-bot-otp" className="live-bot-label">
                הזינו את הקוד שקיבלתם ב-SMS
              </label>
              <input
                id="live-bot-otp"
                type="text"
                dir="ltr"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={8}
                className="live-bot-input live-bot-otp-input"
                placeholder="• • • • • •"
                value={otpCode}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 8);
                  setOtpCode(digits);
                  if (error) setError('');
                }}
                disabled={isLoading}
                autoFocus
                required
              />
            </div>

            <button
              type="submit"
              className="live-bot-submit-btn btn-shimmer"
              disabled={isLoading || otpCode.length < 4}
            >
              {isLoading ? (
                <>
                  <RefreshCw size={18} className="live-bot-spin" />
                  <span>מאמת ומחייג אליך...</span>
                </>
              ) : (
                <>
                  <Zap size={19} />
                  <span>אמת קוד והתקשר אליי עכשיו</span>
                  <ArrowLeft size={18} />
                </>
              )}
            </button>

            <div className="live-bot-resend-row">
              {resendCooldown > 0 ? (
                <span className="live-bot-cooldown-text">
                  לא קיבלתם? ניתן לשלוח קוד חדש בעוד <strong>{resendCooldown}</strong> שניות
                </span>
              ) : (
                <button
                  type="button"
                  className="live-bot-resend-btn"
                  onClick={sendOtpRequest}
                  disabled={isLoading}
                >
                  <RefreshCw size={14} />
                  <span>שלחו לי קוד חדש</span>
                </button>
              )}
            </div>
          </form>
        )}

        {/* Step 3: Bot is Calling! */}
        {step === 3 && (
          <div className="live-bot-calling-state">
            <div className="live-bot-ringing-visual" aria-hidden="true">
              <div className="live-bot-ring live-bot-ring-1" />
              <div className="live-bot-ring live-bot-ring-2" />
              <div className="live-bot-phone-circle">
                <PhoneCall size={36} />
              </div>
            </div>

            <div className="live-bot-wave-bars" aria-hidden="true">
              {[14, 28, 20, 34, 26, 18, 32, 22, 16].map((h, i) => (
                <span
                  key={i}
                  className="live-bot-wave-bar"
                  style={{ height: `${h}px`, animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>

            <div className="live-bot-calling-badge">
              <CheckCircle2 size={16} />
              <span>האימות הושלם בהצלחה</span>
            </div>

            <h3 className="live-bot-calling-title">הטלפון שלך מצלצל עכשיו!</h3>
            <p className="live-bot-calling-desc">{callMessage}</p>

            <div className="live-bot-tips">
              <div className="live-bot-tips-title">מה כדאי לנסות בשיחה?</div>
              <div className="live-bot-tips-grid">
                <span className="live-bot-tip-chip">⚡ בדקו את המהירות (&lt; 1 שניה)</span>
                <span className="live-bot-tip-chip">🗣️ נסו לקטוע את הבוט באמצע משפט</span>
                <span className="live-bot-tip-chip">😄 הקשיבו לרגש, לנשימות ולצחוקים</span>
                <span className="live-bot-tip-chip">❓ תשאלו שאלות מפתיעות על העסק</span>
              </div>
            </div>

            <div className="live-bot-calling-actions">
              <button
                type="button"
                className="live-bot-submit-btn btn-shimmer"
                onClick={handleLeadFallback}
              >
                <Sparkles size={18} />
                <span>אהבתם את הבסיס? תאמו אפיון למערכת של הארגון שלכם</span>
                <ArrowLeft size={18} />
              </button>

              <button
                type="button"
                className="live-bot-retry-link"
                onClick={handleReset}
              >
                נסה שוב עם מספר אחר
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
