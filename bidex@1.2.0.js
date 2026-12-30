/* generated — bidex@1.2.0.js (chat + measurement inline) */
// מקור יחיד לצבעי המיתוג — החלפה כאן בלבד ✓
const WIDGET_STYLES = `
#cp-widget {
    --yb: #2563EB; --yb-text: #fff;
    /* 🎨 theme tokens — light (ברירת מחדל) · dark ע"י data-theme על #cp-widget (פרמטר theme של האתר המארח) */
    --cp-bg: #ffffff; --cp-surface: #ffffff;
    --cp-text: #111111; --cp-text-soft: #222222; --cp-text-muted: #555555;
    --cp-muted: #666666; --cp-faint: #999999;
    --cp-border: #dddddd; --cp-border-strong: #111111; --cp-border-soft: #eeeeee;
    --cp-hover: #f2f2f2; --cp-menu-border: #e5e5e5;
    --cp-bubble-mine: #e8e8e8; --cp-bubble-bot: #f0f0f0;
    --cp-banner-bg: #f6f6f6; --cp-banner-text: #555555;
    --cp-nudge-bg: #fff7e6;
    --cp-quote-bg: rgba(0,0,0,.05); --cp-quote-border: #111111; --cp-quote-business-bg: rgba(255,255,255,.2);
    --cp-file-bg: rgba(0,0,0,.06); --cp-file-business-bg: rgba(17,17,17,.08);
  }
  #cp-widget[data-theme="dark"] {
    --cp-bg: #18181b; --cp-surface: #18181b;
    --cp-text: #f4f4f5; --cp-text-soft: #f4f4f5; --cp-text-muted: #d4d4d8;
    --cp-muted: #a1a1aa; --cp-faint: #71717a;
    --cp-border: #3f3f46; --cp-border-strong: #52525b; --cp-border-soft: #27272a;
    --cp-hover: #27272a; --cp-menu-border: #3f3f46;
    --cp-bubble-mine: #27272a; --cp-bubble-bot: #27272a;
    --cp-banner-bg: #27272a; --cp-banner-text: #d4d4d8;
    --cp-nudge-bg: #2a2410;
    --cp-quote-bg: rgba(255,255,255,.08); --cp-quote-border: #f4f4f5; --cp-quote-business-bg: rgba(0,0,0,.25);
    --cp-file-bg: rgba(255,255,255,.08); --cp-file-business-bg: rgba(0,0,0,.25);
  }
    #cp-widget, #cp-widget * { box-sizing: border-box !important; margin: 0 !important; padding: 0 !important; }
    /* הבטחת שכפתור ה-✕ (והכפתורים בכלל) תמיד ניתנים ללחיצה — גם אם האתר המארח
       מכסה אותם באלמנט אחר או מגדיר pointer-events */
    #cp-widget button, #cp-widget a, #cp-widget input { pointer-events: auto !important; }
    #cp-widget #cp-close { position: relative !important; z-index: 10 !important; }
    #cp-widget #cp-header-actions { position: relative !important; z-index: 10 !important; }
    #cp-widget { position: fixed !important; left: 24px !important; font-family: system-ui, sans-serif !important; direction: rtl !important; }
    #cp-widget input, #cp-widget button, #cp-widget textarea { font-family: inherit !important; }
    #cp-widget input { width: auto !important; max-width: none !important; }
    #cp-widget button { width: auto !important; max-width: none !important; }
    #cp-widget #cp-toggle { width: 56px !important; height: 56px !important; border-radius: 50% !important; background: var(--yb) !important; color: var(--yb-text) !important; border: none !important; cursor: pointer !important; box-shadow: 0 4px 16px rgba(247,236,12,.4) !important; transition: transform .2s !important; display: flex !important; align-items: center !important; justify-content: center !important; }
    #cp-widget #cp-toggle:hover { transform: scale(1.08) !important; }
    #cp-widget #cp-toggle.cp-hidden { display: none !important; }
    #cp-widget #cp-window { color: var(--cp-text-soft) !important; position: absolute !important; bottom: 70px !important; left: 0 !important; width: 320px !important; height: 500px !important; background: var(--cp-bg) !important; border-radius: 16px !important; box-shadow: 0 8px 32px rgba(0,0,0,.15) !important; display: flex !important; flex-direction: column !important; overflow: hidden !important; }
    /* הסתרת החלון — משתמשים ב-class (לא ב-inline style) כדי לעקוף את display:flex !important
       למעלה. כך כפתור ה-✕ יכול לסגור את החלון בלי לשנות את הפריסה. */
    #cp-widget #cp-window.cp-hidden { display: none !important; }
/* במצב החלטה (לפני בחירה) מסתירים את אזור ההודעות ושדה הכתיבה — ב-!important,
   כי לשניהם יש display:flex !important משלהם שדורס סגנון inline. */
#cp-widget #cp-window.cp-auth-mode #cp-messages,
#cp-widget #cp-window.cp-auth-mode #cp-input-row { display: none !important; }
/* עסק מושבת — הכתיבה נחסמת. ב-!important כי לשורה יש display:flex !important משלה,
   שדורס סגנון inline (אותה מלכודת של מסך ההחלטה). */
#cp-widget #cp-window.cp-inactive #cp-input-row { display: none !important; }
    @media (max-width: 480px) {
      #cp-widget { left: 12px !important; right: 12px !important; }
      #cp-widget #cp-window { width: auto !important; left: 0 !important; right: 0 !important; max-width: 320px !important; height: min(500px, calc(100dvh - 220px)) !important; }
    }

    #cp-widget #cp-header { background: var(--yb) !important; color: var(--yb-text) !important; padding: 14px 16px !important; font-weight: 600 !important; font-size: 15px !important; display: flex !important; justify-content: space-between !important; align-items: center !important; }
    #cp-widget #cp-header-actions { display: flex !important; align-items: center !important; gap: 6px !important; }
    #cp-widget #cp-close { background: none !important; border: none !important; color: var(--yb-text) !important; font-size: 20px !important; cursor: pointer !important; line-height: 1 !important; padding: 0 !important; }
    #cp-widget #cp-messages { color: var(--cp-text) !important; flex: 1 !important; overflow-y: auto !important; padding: 12px !important; display: flex !important; flex-direction: column !important; gap: 8px !important; }
    #cp-widget .cp-msg { color: var(--cp-text) !important; max-width: 80% !important; padding: 9px 13px !important; border-radius: 16px !important; font-size: 14px !important; line-height: 1.5 !important; word-break: break-word !important; }
    #cp-widget .cp-msg--visitor { background: var(--cp-bubble-mine) !important; align-self: flex-end !important; border-radius: 16px 16px 4px 16px !important; }
    #cp-widget .cp-msg--business { background: var(--yb) !important; color: var(--yb-text) !important; align-self: flex-start !important; border-radius: 16px 16px 16px 4px !important; }
    #cp-widget .cp-msg--bot { color: var(--cp-text) !important; background: var(--cp-bubble-bot) !important; align-self: flex-start !important; border-radius: 16px 16px 16px 4px !important; font-style: italic !important; color: var(--cp-text-muted) !important; }
    /* checkmark — ✓ נשלח (אפור), ✓✓ נקרא (כחול) — כמו וואטסאפ */
    #cp-widget .cp-msg-tick { font-size: 11px !important; color: var(--cp-faint) !important; margin-left: 6px !important; display: inline-block !important; letter-spacing: -1px !important; vertical-align: middle !important; }
    #cp-widget .cp-msg-tick.cp-read { color: #34b7f1 !important; }
    #cp-widget #cp-input-row { display: flex !important; padding: 10px !important; border-top: 1px solid var(--cp-border-soft) !important; gap: 8px !important; box-sizing: border-box !important; width: 100% !important; max-width: 100% !important; }
    #cp-widget #cp-input { color: var(--cp-text) !important; flex: 1 1 auto !important; min-width: 0 !important; width: auto !important; padding: 9px 12px !important; border: 1px solid var(--cp-border-strong) !important; border-radius: 24px !important; font-size: 14px !important; outline: none !important; box-sizing: border-box !important; }
    #cp-widget #cp-send { padding: 9px 16px !important; background: var(--yb) !important; color: var(--yb-text) !important; border: none !important; border-radius: 24px !important; cursor: pointer !important; font-size: 14px !important; flex: 0 0 auto !important; white-space: nowrap !important; }
    #cp-widget #cp-attach { width: 38px !important; height: 38px !important; border-radius: 50% !important; background: var(--cp-surface) !important; color: var(--cp-text-muted) !important; border: 1px solid var(--cp-border) !important; cursor: pointer !important; display: flex !important; align-items: center !important; justify-content: center !important; flex: 0 0 auto !important; transition: background .15s, color .15s !important; box-sizing: border-box !important; }

    #cp-widget #cp-attach:hover { background: var(--yb); color: var(--yb-text); border-color: var(--yb); }
    #cp-widget #cp-attach svg { width: 18px; height: 18px; }
    #cp-widget #cp-attach:disabled { opacity: .4; cursor: default; }
    #cp-widget .cp-msg-attach { display: block; margin-top: 6px; position: relative; min-height: 60px; }
    #cp-widget .cp-msg-attach img { max-width: 100%; max-height: 180px; border-radius: 10px; display: block; cursor: pointer; }
    /* loader — מוצג בזמן שהתמונה נטענת ומוסר אחרי שהיא נטענה */
    #cp-widget .cp-msg-attach .cp-img-loader { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: var(--cp-bubble-bot); border-radius: 10px; }
    #cp-widget .cp-msg-attach .cp-img-loader::after { content: ''; width: 22px; height: 22px; border: 2px solid var(--cp-border); border-top-color: var(--yb); border-radius: 50%; animation: cp-spin .8s linear infinite; }
    #cp-widget .cp-msg-file { display: flex; align-items: center; gap: 8px; background: var(--cp-file-bg); border-radius: 10px; padding: 8px 10px; text-decoration: none; color: inherit; font-size: 13px; max-width: 220px; }
    #cp-widget .cp-msg-file svg { width: 18px; height: 18px; flex-shrink: 0; }
    #cp-widget .cp-msg-file span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    #cp-widget .cp-msg--business .cp-msg-file { background: var(--cp-file-business-bg); }
    #cp-widget #cp-uploading { display: none; align-items: center; gap: 8px; padding: 8px 12px; font-size: 13px; color: var(--cp-muted); border-top: 1px solid var(--cp-border-soft); }
    #cp-widget #cp-uploading .cp-spinner { width: 14px; height: 14px; border: 2px solid var(--cp-border); border-top-color: var(--yb); border-radius: 50%; animation: cp-spin .8s linear infinite; }
    @keyframes cp-spin { to { transform: rotate(360deg); } }
    #cp-widget #cp-attach-error { display: none; padding: 6px 12px; font-size: 12px; color: #d32f2f; border-top: 1px solid var(--cp-border-soft); }
    /* כפתורי quick-reply — עטופים יחד עם הודעת הבוט (בתוך אותה בועה), כמו בוואטסאפ/טלגרם */
    #cp-widget .cp-msg-buttons { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
    #cp-widget .cp-quick-btn { padding: 7px 14px; background: var(--cp-surface); color: var(--cp-text-soft); border: 1.5px solid var(--yb); border-radius: 18px; cursor: pointer; font-size: 13px; font-family: system-ui, sans-serif; transition: background .15s; }
    #cp-widget .cp-quick-btn:hover { background: var(--yb); color: var(--yb-text); }
    #cp-widget .cp-quick-btn:disabled { opacity: .5; cursor: default; }
    #cp-widget #cp-transfer { padding: 8px 16px; background: var(--yb); color: var(--yb-text); border: none; border-radius: 24px; cursor: pointer; font-size: 14px; font-family: system-ui, sans-serif; font-weight: 600; width: 100%; }
    /* fallback — אזור כפתורים נפרד (בשימוש רק אם אין הודעת בוט אחרונה להצמיד אליה) */
    #cp-widget #cp-buttons { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px; border-top: 1px solid var(--cp-border-soft); }

    #cp-widget #cp-version { display: block; text-align: center; font-size: 10px; color: var(--cp-faint); padding: 4px 0 6px; font-family: sans-serif; }
    #cp-widget #cp-tooltip { position: fixed; left: 90px; background: #222; color: #fff; font-size: 13px; padding: 7px 12px; border-radius: 8px; white-space: nowrap; pointer-events: none; opacity: 0; transition: opacity .2s; font-family: system-ui, sans-serif; }
    #cp-widget #cp-auth-screen { display: none; flex-direction: column; align-items: center; justify-content: flex-start; gap: 8px; padding: 18px 16px; flex: 1; text-align: center; overflow-y: auto; min-height: 0; }
    #cp-widget #cp-auth-main, #cp-widget #cp-auth-code-step, #cp-widget #cp-auth-name-step { display: flex; flex-direction: column; align-items: center; gap: 8px; }
    #cp-widget #cp-auth-screen .cp-auth-icon { font-size: 2rem; margin-bottom: 2px; }
    #cp-widget #cp-auth-screen p { font-size: 14px; color: var(--cp-text-muted); line-height: 1.6; margin: 0 0 6px; }
    #cp-widget .cp-auth-btn { width: 240px !important; max-width: 100% !important; padding: 10px 18px !important; border: none; border-radius: 24px; cursor: pointer; font-size: 15px; font-family: system-ui, sans-serif; background: var(--yb); color: var(--yb-text); font-weight: 600; }
    #cp-widget .cp-auth-btn:disabled { opacity: .5; cursor: default; }
    #cp-widget .cp-auth-link { background: none; color: var(--cp-muted); font-size: 13px; text-decoration: underline; cursor: pointer; border: none; font-family: system-ui, sans-serif; padding: 4px 8px !important; }
    #cp-widget #cp-auth-error { color: #d32f2f; font-size: 12px; margin: 0; min-height: 16px; }
    #cp-widget .cp-auth-ok-text { color: #2e7d32; font-size: 13px; font-weight: 600; margin: 0; }
    /* באנר "רוצה לקבל את התשובה למייל?" — מתחת לכותרת אחרי דילוג, ניתן לביטול ✓ */
    #cp-widget #cp-email-nudge { display: none; align-items: center; gap: 8px; padding: 10px 14px !important; margin: 0 !important; background: var(--cp-nudge-bg) !important; border-bottom: 1px solid var(--cp-border-soft) !important; font-size: 13px !important; color: var(--cp-text) !important; font-family: system-ui, sans-serif !important; }
    #cp-widget #cp-email-nudge .cp-email-nudge-text { flex: 1; line-height: 1.4; }
    #cp-widget #cp-email-nudge-yes { background: var(--yb) !important; color: var(--yb-text) !important; border: none !important; border-radius: 16px !important; padding: 6px 14px !important; cursor: pointer !important; font-size: 12px !important; font-weight: 600 !important; font-family: system-ui, sans-serif !important; white-space: nowrap !important; }
    /* ריפליי (MSG-01) — ציטוט, הבזק גלילה, תפריט ובאנר ✓ (UI נקי: בלי כפתור גלוי ✗) */
    #cp-widget .cp-msg { position: relative !important; }
    #cp-widget .cp-msg-quote { display: block; padding: 4px 8px; margin-bottom: 6px; border-left: 3px solid var(--yb); background: var(--cp-quote-bg); border-radius: 6px; font-size: 12px; color: var(--cp-muted); cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; font-family: system-ui, sans-serif; }
    #cp-widget .cp-msg--business .cp-msg-quote { border-left-color: var(--cp-quote-border); background: var(--cp-quote-business-bg); }
    #cp-widget .cp-msg--flash { animation: cp-msg-flash 1.4s ease; }
    @keyframes cp-msg-flash { 0% { box-shadow: 0 0 0 2px var(--yb); } 100% { box-shadow: none; } }
    #cp-widget .cp-msg-menu { position: fixed; z-index: 2147483647; background: var(--cp-surface); border: 1px solid var(--cp-menu-border); border-radius: 10px; box-shadow: 0 6px 24px rgba(0,0,0,.18); padding: 4px; font-family: system-ui, sans-serif; min-width: 120px; }
    #cp-widget .cp-msg-menu button { display: block; width: 100%; text-align: right; padding: 8px 12px; border: none; background: none; color: var(--cp-text); font-size: 13px; cursor: pointer; border-radius: 7px; font-family: system-ui, sans-serif; }
    #cp-widget .cp-msg-menu button:hover { background: var(--cp-hover); }
    #cp-widget #cp-reply-banner { display: none; align-items: center; gap: 8px; margin: 0 10px; padding: 7px 10px; background: var(--cp-banner-bg); border: 1px solid var(--cp-border-soft); border-radius: 10px 10px 0 0; font-size: 12px; color: var(--cp-banner-text); font-family: system-ui, sans-serif; }
    #cp-widget #cp-reply-banner span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    #cp-widget #cp-reply-banner button { border: none; background: none; color: var(--cp-faint); cursor: pointer; font-size: 14px; padding: 0; font-family: system-ui, sans-serif; }
  
#cp-widget .cp-auth-icon svg { stroke: var(--yb); }
`;

// תבנית ה-HTML של הווידג'ט — נפרדת מהלוגיקה (עריכות UI כאן בלבד).
function widgetTemplate(safeSiteName, siteDomain, guestAuthed) {
  return `
    ${guestAuthed ? '' : '<div id="cp-tooltip">נשלח לך מייל כשהעסק יענה 🔔</div>'}
    <button id="cp-toggle" title="צ'אט עם ${safeSiteName}"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></button>
    <div id="cp-window" class="cp-hidden">
      <div id="cp-header"><span>${safeSiteName}</span><span id="cp-auth-status" style="font-size:11px;opacity:.65;margin-left:6px"></span><div id="cp-header-actions"><button id="cp-logout" title="התנתק" style="background:none;border:none;color:inherit;font-size:13px;cursor:pointer;display:none"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></button><button id="cp-close">✕</button></div></div>
      <div id="cp-email-nudge"><span class="cp-email-nudge-text">רוצה לקבל את התשובה למייל?</span><button id="cp-email-nudge-yes">הוסף מייל</button></div>
      <div id="cp-auth-screen">
        <span class="cp-auth-icon"><svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></span>
        <div id="cp-auth-main">
          <p>הזן מייל — נשמור לך את השיחה ונעדכן אותך כשהעסק עונה</p>
          <input id="cp-auth-email" type="email" placeholder="כתובת מייל" autocomplete="email" style="width:240px !important;padding:10px 12px !important;border:1px solid var(--cp-border);border-radius:10px;background:var(--cp-surface);color:var(--cp-text);font-size:14px;margin-bottom:10px;box-sizing:border-box;text-align:center;direction:ltr">
          <button class="cp-auth-btn" id="cp-auth-login">עדכן מייל</button>
          <span style="font-size:12px;color:var(--cp-faint);margin:2px 0">או</span>
          ${siteDomain ? `<button class="cp-auth-btn" id="cp-connect-bidex" style="background:var(--cp-surface);color:#2563EB;border:1px solid #2563EB">התחבר עם Bidex</button>` : ''}
          <div style="width:100%;border-top:1px solid var(--cp-border-soft);margin:8px 0"></div>
          <button class="cp-auth-btn" id="cp-auth-skip" style="background:var(--cp-surface);color:var(--cp-muted);border:1px solid var(--cp-border)">המשך ללא מייל</button>
          <p style="font-size:11px;color:var(--cp-faint);margin:4px 0 0">לא יהיה אפשרי לחזור לשיחה לאחר סגירת הדף</p>
        </div>
        <div id="cp-auth-code-step" style="display:none">
          <p>בדוק את המייל שלך — שלחנו קוד (כולל ספאם). הזן אותו כאן:</p>
          <input id="cp-auth-otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="000000" dir="ltr" style="width:180px !important;padding:10px 12px !important;border:1px solid var(--cp-border);border-radius:10px;background:var(--cp-surface);color:var(--cp-text);font-size:20px;letter-spacing:6px;margin-bottom:10px;box-sizing:border-box;text-align:center">
          <button class="cp-auth-btn" id="cp-auth-verify" disabled>אמת</button>
          <button class="cp-auth-link" id="cp-auth-code-skip" style="margin-top:8px">המשך ללא מייל</button>
          <button class="cp-auth-link" id="cp-auth-back" style="margin-top:4px">שנה מייל</button>
        </div>
        <div id="cp-auth-terms-step" style="display:none">
          <p>רגע אחד — אישור תנאים (פעם אחת בלבד)</p>
          <label style="display:flex;align-items:flex-start;gap:8px;font-size:12px;color:var(--cp-muted);margin:2px 0 8px;text-align:right;cursor:pointer;max-width:240px;line-height:1.4"><input id="cp-consent-terms" type="checkbox" style="margin-top:2px;flex-shrink:0;accent-color:#2563EB"><span>אני מסכים לתנאי השימוש ולמדיניות הפרטיות</span></label>
          <label style="display:flex;align-items:flex-start;gap:8px;font-size:12px;color:var(--cp-muted);margin:2px 0;text-align:right;cursor:pointer;max-width:240px;line-height:1.4"><input id="cp-consent-delivery" type="checkbox" style="margin-top:2px;flex-shrink:0;accent-color:#2563EB"><span>אני מאשר קבלת דיוור שיווקי במייל ואמצעים נוספים</span></label>
          <button class="cp-auth-btn" id="cp-auth-terms-save" disabled>המשך</button>
        </div>
        <div id="cp-auth-name-step" style="display:none">
          <p>ואיך לקרוא לך? (לא חובה)</p>
          <input id="cp-auth-name" type="text" placeholder="השם שלך" autocomplete="name" style="width:240px !important;padding:10px 12px !important;border:1px solid var(--cp-border);border-radius:10px;background:var(--cp-surface);color:var(--cp-text);font-size:14px;margin-bottom:10px;box-sizing:border-box;text-align:center">
          <button class="cp-auth-btn" id="cp-auth-name-save">המשך</button>
          <button class="cp-auth-link" id="cp-auth-name-skip" style="margin-top:8px">דלג</button>
          <button class="cp-auth-link" id="cp-auth-name-back" style="margin-top:4px">שנה מייל</button>
        </div>
        <p id="cp-auth-error"></p>
      </div>
      <div id="cp-messages"></div>
      <div id="cp-buttons"></div>
      <div id="cp-uploading"><span class="cp-spinner"></span><span>מעלה קובץ...</span></div>
      <div id="cp-attach-error"></div>
      <div id="cp-input-row">
        <button id="cp-attach" title="צרף קובץ"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg></button>
        <input id="cp-input" type="text" placeholder="כתוב הודעה..." autocomplete="off" />
        <button id="cp-send">שלח</button>
      </div>
      <input id="cp-file-input" type="file" style="display:none" />
      <a id="cp-version" href="https://bidex.co.il" target="_blank" rel="noopener">Bidex@1.2.0</a>
      <div id="cp-logout-confirm" style="display:none;position:absolute;inset:0;background:rgba(0,0,0,.55);z-index:60;align-items:center;justify-content:center;padding:20px;border-radius:16px">
        <div style="background:var(--cp-surface);border-radius:12px;padding:20px;max-width:280px;text-align:center;font-family:system-ui,sans-serif">
          <p style="font-size:15px;color:var(--cp-text);margin:0 0 8px;font-weight:600">יציאה מבידקס במחשב זה</p>
          <p style="font-size:13px;color:var(--cp-muted);margin:0 0 16px;line-height:1.5">תנותק מכל האתרים במחשב הזה — כולל Bidex. המכשירים האחרים שלך יישארו מחוברים.</p>
          <div style="display:flex;gap:8px">
            <button id="cp-logout-cancel" style="flex:1;padding:10px;border:1px solid var(--cp-border);border-radius:8px;background:var(--cp-surface);color:var(--cp-text);font-size:14px;cursor:pointer;font-family:system-ui,sans-serif">ביטול</button>
            <button id="cp-logout-confirm-btn" style="flex:1;padding:10px;border:none;border-radius:8px;background:#d32f2f;color:#fff;font-size:14px;cursor:pointer;font-weight:600;font-family:system-ui,sans-serif">התנתק</button>
          </div>
        </div>
      </div>
    </div>

`;
}

// debug.js — פונקציית לוג ראשית לקונסול הדפדפן (בשליטה של דגל מהשרת).
// ברירת מחדל: שקט — אין לוגים בקונסול ✗. רק כש-DEBUG_LOGS=1 ב-Railway → הדגל מגיע ללקוח → מדפיס.
// כלל: כל לוג דיאגנוסטי לקונסול עובר דרך debugLog() — לא console.log ישיר ✗.

let debugEnabled = false;

/** הפעלת/כיבוי לוגים — נקרא מהשרת עם הדגל (קונפיג האתר: debugLogs). */
function setDebugEnabled(v) {
  debugEnabled = v === true || v === 1 || v === '1';
}

/** פונקציית לוג ראשית — כל לוג לקונסול הדפדפן עובר דרכה בלבד. */
function debugLog(...args) {
  if (debugEnabled) console.log('[bidex-debug]', ...args);
}

// validate-outcome.js — פונקציה טהורה (בלי תלות): מסווגת את תוצאת ה-validate של ה-access token.
// מופרדת כדי לבדוק אותה ביחידה (החריג "פונקציה טהורה" — בלי מוקים). נכללת ב-widget (גלובלי) וגם נדרשת בבדיקות.
// סיווגים: 'valid' (תקף) · 'invalid' (טוקן לא-תקף ⇒ ניקוי) · 'transient' (רשת/5xx ⇒ retry, לא ניקוי) · 'unknown' (לא יודעים ⇒ לא ניקוי).
// ⚠️ fail-safe (באג #8): ניקוי הטוקן **רק** על 'invalid'. רשת/5xx/גוף-לא-ברור ⇒ לא מנקים.
function classifyValidateOutcome(data, status, threw) {
  if (threw) return 'transient'; // רשת ⇒ השרת לא העריך ⇒ לא ניקוי
  if (status >= 500) return 'transient'; // 5xx ⇒ כשל שרת חולף ⇒ לא ניקוי
  if (data && data.valid === true) return 'valid';
  if (data && data.valid === false) return 'invalid'; // טוקן לא-תקף ⇒ ניקוי (החלטת מוצר §2ה)
  return 'unknown'; // 4xx / גוף לא-ברור ⇒ לא יודעים ⇒ לא ניקוי
}
if (typeof module !== 'undefined' && module.exports) module.exports = { classifyValidateOutcome };
(function () {
  'use strict';

  const pos = window.YBCoordinator
    ? window.YBCoordinator.register('chat', {
        side: 'left',
        size: 56,
        onShow: () => { const t = document.getElementById('cp-toggle'); if (t) t.classList.remove('cp-hidden'); },
        onHide: () => { const t = document.getElementById('cp-toggle'); if (t) t.classList.add('cp-hidden'); },
      })
    : { bottom: 24, zIndex: 99999 };


  // בידוד CSS מלא: כל הסלקטורים מקודדים תחת #cp-widget (סלקטור צאצא),
  // כך שה-CSS של הווידג'ט לא "דולף" החוצה ושובר את האתר המארח,
  // וה-CSS של האתר לא נכנס פנימה ושובר את מראה הווידג'ט.
  // (פתרון זה שומר את הווידג'ט ב-DOM הרגיל — לא shadow DOM — כך שהכפתור נשאר גלוי.)
  const style = document.createElement('style');
  style.textContent = WIDGET_STYLES;
  document.head.appendChild(style);



    // URL השרת: עדיפות ל-data-platform (שהלאדר של scriptable.dev מציב),
  // אחרת נגזר מהsrc של הscript. ברירת מחדל ל-production API.
  const scriptTag = document.querySelector('script[data-token]');
  const PLATFORM_URL = (scriptTag && scriptTag.dataset.platform) || 'https://api.bidex.co.il';
  // 🎨 theme — פרמטר data-theme על תג ההטמעה (light · dark · inherit), אופציונלי.
  // ברירת מחדל: inherit = זיהוי ערכת האתר המארח לפי בהירות רקע העמוד (כהה ⇒ dark, אחרת light).
  const THEME_PARAM = (scriptTag && scriptTag.dataset.theme) ? scriptTag.dataset.theme.toLowerCase() : 'inherit';
  function resolveTheme() {
    if (THEME_PARAM === 'dark' || THEME_PARAM === 'light') return THEME_PARAM;
    // inherit (או ערך לא מוכר): קוראים את צבע הרקע המחושב של העמוד המארח.
    // כהה (בהירות < 128) ⇒ dark, אחרת light — לא לשבור אתרים קיימים ✗.
    try {
      const m = getComputedStyle(document.body).backgroundColor.match(/rgba?\(([^)]+)\)/);
      if (!m) return 'light';
      const c = m[1].split(',').map((v) => Number(v.trim()));
      return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 128 ? 'dark' : 'light';
    } catch { return 'light'; }
  }
  // placeholder "הקובץ הוסר" — מוצג כשקובץ חסר ב-R2 (fallback, שוכן ב-R2 ✓).
  const fileRemovedPlaceholder = (fileUrl) => {
    const parts = fileUrl.split('/');
    return parts.length < 4
      ? 'https://pub-f047be1f469749538a2176a31487c3ea.r2.dev/prod/placeholders/file-removed.svg'
      : parts.slice(0, 4).join('/') + '/placeholders/file-removed.svg';
  };

    let socket = null;
  let conversationId = null;
  let businessId = null;
  // כתובת האפליקציה (הצרכן) — מגיעה מהשרת (getSiteByToken) לקישור "מעבר ל-Bidex" ✓
  let appUrl = 'https://www.bidex.co.il';
  // כתובת אפליקציית העסקים (bizapp) — פר-סביבה, לקישור עמוק "להמשיך כעסק" (שלב 3) ✓
  let bizAppUrl = 'https://bizapp.bidex.co.il';
  // האם המשתמש הנוכחי הוא "משתמש עסקי" (מחזיק עסקים) — מהשרת (/validate) ⇒ מציגים כפתור "להמשיך כעסק".
  let isBusinessUser = false;
  // דומיין מאומת של העסק — נתיב 3 ("התחבר עם Bidex") מוצג רק לאתר עם דומיין מאומת ✓.
  let siteDomain = null;
  // מפתח localStorage ספציפי ל-business — כך ששיחה של אתר אחד לא תתערבב עם אתר אחר.
  // (הבעיה הקודמת: guestToken גלובלי אחד גרם לכך שהודעה נשלחה לשיחה של אתר אחר.)
  let guestToken = null;
  // האם הכניסה הנוכחית היא שיחה חדשה (אין guestToken שמור) — למדידת chat.entered ✓
  let widgetIsNewConversation = true;
  let guestAuthed = false;
  // המשתמש בחר "להתחברות מאוחר יותר" — אל תציע שוב אחרי כל הודעה
  let guestSkipped = localStorage.getItem('cp_guest_skipped') === '1';
  // חותמת "נקרא ע"י העסק" — לסמני ✓ (נשלח) / ✓✓ (נקרא) על הודעות האורח
  let businessLastReadAt = null;

  // מפתחות localStorage:
  // - זהות (מחובר/דילג) = גלובלית — משתמש שהתחבר נשאר מחובר בכל אתר (אותו מכשיר).
  // - שיחה (guestToken) = ספציפית ל-business — כל עסק מקבל שיחה נפרדת (מונע ערבוב בין עסקים).
  function guestTokenKey() { return 'cp_guest_token_' + businessId; }
  // ⚠️ **02/12/2026:** מזהה השיחה נשמר ב-**localStorage** ✓ — אותו דפדפן תמיד ממשיך את אותה
  // שיחה (החלטת מוצר #3: "אין הגבלת זמן"). נמחק רק ב-logout/איפוס מפורש ✓.
  function readGuestToken() { return localStorage.getItem(guestTokenKey()); }
  function writeGuestToken(t) { if (t) localStorage.setItem(guestTokenKey(), t); }
  function clearGuestTokenStorage() { localStorage.removeItem(guestTokenKey()); }
  function guestAuthedKey() { return 'cp_guest_authed'; }
  function guestSkippedKey() { return 'cp_guest_skipped'; }

  // --- התחברות גלובלית (cross-browser) ---
  // ה-cookie של הסשן (guest_session) הוא "צד שלישי" באתרי לקוחות ונחסם בדפדפנים
  // (Chromium 2026, Safari). לכן ההתחברות נעשית בתוך הצ'אט עצמו (OTP),
  // וה-widget מקבל בחזרה access token ושולח אותו מפורשות לשרת.
  // ה-refresh token (guest_session cookie) נשאר first-party בלבד (httpOnly).
  let accessToken = localStorage.getItem('cp_session');
  function accessTokenKey() { return 'cp_session'; }
  // מזהה אנונימי יציב (localStorage) — מדידת "חזרה לאותו אתר" (אותו מפתח `fl_anon` של analytics.js).
  function anonIdKey() { return 'fl_anon'; }
  function readAnonId() {
    try {
      const id = localStorage.getItem(anonIdKey());
      if (id) return id;
      const fresh = (window.crypto && window.crypto.randomUUID) ? window.crypto.randomUUID() : 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      localStorage.setItem(anonIdKey(), fresh);
      return fresh;
    } catch { return ''; }
  }
  // 📊 מדידת-מוצר (שלנו, לא אנליטיקס העסק) — POST /api/product-event, best-effort.
  function trackProduct(name, props) {
    try {
      fetch(`${PLATFORM_URL}/api/product-event`, {
        method: 'POST',
        credentials: 'omit', // אנליטיקס אנונימי — בלי קוקי סשן ⇒ csrf-origin-guard לא חוסם (לא דולף קוקי לטלמטריה ✓)
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ events: [{ name, props: props || {} }], anonId: readAnonId() }),
      }).catch(() => {});
    } catch {}
  }

  // מצב התחברות:
  // 1) access token ב-localStorage (per-origin) — אמת מול השרת.
  // 2) אחרת — לא מחובר. (הזיהוי השקט cross-site הוסר 02/12 — הקוקי SameSite=Lax לא נשלח cross-site.)
  async function refreshAuthState() {
    accessToken = localStorage.getItem(accessTokenKey());
    debugLog('cp_session found:', !!accessToken);
    if (accessToken && await validateAccessToken()) { guestAuthed = true; return; }
    guestAuthed = false;
  }

  // משלים התחברות בווידג'ט — נקודה אחת לכל מסלולי קבלת הטוקן (postMessage / זיווג).
  function applyAuthToken(data) {
    if (!data || !data.accessToken) return;
    accessToken = data.accessToken;
    localStorage.setItem(accessTokenKey(), accessToken);
    guestAuthed = true;
    claimCurrentConversation();
    // ⚠️ **R11:** מחברים מחדש עם הטוקן ✓ — אחרת הודעה שנשלחת מיד אחרי ההתחברות
    // הייתה נשלחת כאנונימית ✗ (השרת קובע זהות לפי הטוקן בלבד ✓).
    connectSocket();
    updateHeaderAuthUI();
    dismissAuthScreen();
  }

  // "ניווט ראשון" — Safari ITP חוסם קוקי צד-שלישי ⇒ אחרי OTP בווידג'ט מטביעים first-party.
  function isSafari() {
    const ua = navigator.userAgent;
    return /AppleWebKit/.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR/.test(ua);
  }
  function maybeStampFirstParty() {
    if (!isSafari() || !accessToken) return;
    const returnUrl = window.location.origin + window.location.pathname;
    window.location.href = `${appUrl}/fp?at=${encodeURIComponent(accessToken)}&return=${encodeURIComponent(returnUrl)}`;
  }

  // מקשר את השיחה הנוכחית (guestToken) לחשבון אחרי התחברות, עם מיזוג:
  // השרת ממזג שיחה אנונימית לתוך השיחה המזוהה הקיימת, ומחזיר אותה.
  async function claimCurrentConversation() {
    if (!accessToken) return;
    try {
      const res = await fetch(`${PLATFORM_URL}/api/guest-auth/claim`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, guestToken, businessId }),
      });
      const data = await res.json();
      if (data && data.ok && data.conversation) {
        // החלף לשיחה המזוהה (הממוזגת) + טען היסטוריה
        conversationId = data.conversation.id;
        guestToken = data.conversation.guestToken;
        writeGuestToken(guestToken);
        businessLastReadAt = data.conversation.businessLastReadAt || null;
        renderHistory(data.conversation.messages || []);
        if (data.offerSaveName) showNameSaveBanner(data.offerSaveName);
      }
    } catch {}
  }

  // 🔄 (15/10): באנר "שמור שם זה" — השם שנאסף בשיחה וטרם נשמר גלובלית.
  function showNameSaveBanner(name) {
    const messages = document.getElementById('cp-messages');
    if (!messages || !messages.parentNode) return;
    const existing = document.getElementById('cp-save-name-banner');
    if (existing) existing.remove();

    const banner = document.createElement('div');
    banner.id = 'cp-save-name-banner';
    banner.style.cssText =
      'padding:8px 12px;background:#fef9c3;color:#333;font-size:13px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;';

    const text = document.createElement('span');
    text.textContent = 'לעדכן את השם שלי גם מול עסקים הבאים שאדבר איתם?';

    const saveBtn = document.createElement('button');
    saveBtn.textContent = 'כן, עדכן';
    saveBtn.style.cssText =
      'background:#2563EB;border:none;border-radius:6px;padding:4px 10px;font-weight:600;cursor:pointer;color:#111;';
    saveBtn.onclick = async function () {
      try {
        await fetch(`${PLATFORM_URL}/api/guest-auth/me`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name, accessToken: accessToken || undefined }),
        });
        banner.remove();
      } catch (e) {
        // הבאנר נשאר — המשתמש יכול לנסות שוב או לעבור לפרופיל
      }
    };

    const dismissBtn = document.createElement('button');
    dismissBtn.textContent = 'לא עכשיו';
    dismissBtn.style.cssText =
      'background:none;border:1px solid #d1d5db;border-radius:6px;padding:4px 10px;cursor:pointer;color:#333;';
    dismissBtn.onclick = function () {
      banner.remove();
    };

    banner.appendChild(text);
    banner.appendChild(saveBtn);
    banner.appendChild(dismissBtn);
    messages.parentNode.insertBefore(banner, messages);
  }

  // ניקוי מקומי מלא (זהות + שיחה + היסטוריה)
  function clearLocalSession() {
    accessToken = null;
    localStorage.removeItem(accessTokenKey());
    guestToken = null;
    conversationId = null;
    clearGuestTokenStorage();
    guestAuthed = false;
    // איפוס "דילג" — אחרי התנתקות המשתמש לא במצב "המשך ללא מייל", הוא פשוט מנותק.
    // (אחרת פתיחה מחדש מציגה את הבאנר במקום מסך התחברות — חוסר עקביות ✗.)
    guestSkipped = false;
    sessionStorage.removeItem(guestSkippedKey());
    clearMessages();
    // ⚠️ **R11:** גם בהתנתקות מחברים מחדש ✓ — אחרת ה-socket נשאר עם הטוקן הישן והודעות
    // של מי שכבר התנתק היו נשלחות בשמו ✗ במקום כאנונימיות ✓.
    connectSocket();
    updateHeaderAuthUI();
  }

  // דיאלוג אישור לפני התנתקות (מקומית) — לא alert ✗, מודאל מעוצב ✓.
  function promptLogout() {
    const modal = document.getElementById('cp-logout-confirm');
    if (modal) modal.style.display = 'flex';
  }
  function hideLogoutConfirm() {
    const modal = document.getElementById('cp-logout-confirm');
    if (modal) modal.style.display = 'none';
  }
  // התנתקות מקומית — מנקה session במחשב הזה בלבד + ניקוי מקומי + חזרה למסך לא-מחובר.
  async function doLogout() {
    hideLogoutConfirm();
    try {
      await fetch(`${PLATFORM_URL}/api/guest-auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken }),
      });
    } catch {}
    clearLocalSession();
    showAuthScreen(); // ה-UI מראה "מנותק" — מסך הזנת מייל, לא UI של מחובר.
  }

  // ניקוי צ'אט (מקומי בלבד) — עבור אורח/משתמש שרוצה למחוק את ההיסטוריה המוצגת
  function clearChat() {
    guestToken = null;
    conversationId = null;
    clearGuestTokenStorage();
    clearMessages();
  }

  // אימות access token מול השרת — מחזיר true אם תקף.
  // ⚠️ fail-safe (תוקן 05/12): מנקים את הטוקן **רק** על valid:false (טוקן לא-תקף).
  // כשל רשת / 5xx = חולף ⇒ retry קצר + **לא מנקים** — מונע את הבאג שבו "Load failed"
  // תחת עומס ניקה את cp_session והציג מסך התחברות ✗ (באג #8).
  async function validateAccessToken() {
    if (!accessToken) return false;
    const attempts = 2;
    for (let attempt = 0; attempt < attempts; attempt++) {
      let data = null;
      let status = null;
      let threw = false;
      try {
        const res = await fetch(`${PLATFORM_URL}/api/guest-auth/validate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ accessToken }),
        });
        // השרת מחזיר 200 עם valid:false לטוקן לא תקף (כדי לא להרעיש בקונסולה)
        status = res.status;
        if (res.ok) {
          data = await res.json().catch(() => null);
          debugLog('validate result:', data?.valid);
        } else {
          debugLog('validate failed: HTTP', res.status);
        }
      } catch (e) {
        threw = true;
        debugLog('validate failed: network', e?.message);
      }
      const outcome = classifyValidateOutcome(data, status, threw);
      if (outcome === 'valid') { isBusinessUser = !!(data && data.isBusinessUser); return true; }
      if (outcome === 'invalid') break; // טוקן לא-תקף ⇒ ניקוי (לא retry)
      if (outcome === 'transient' && attempt < attempts - 1) {
        await new Promise((r) => setTimeout(r, 400)); // רשת/5xx ⇒ חולף ⇒ retry
        continue;
      }
      return false; // unknown (4xx/גוף לא-ברור) / transient אחרי retry ⇒ שמור טוקן
    }
    // מנותק (התנתקות ממקום אחר / פג תוקף) — נקה מקומית. מגיעים לכאן רק על valid:false.
    accessToken = null;
    localStorage.removeItem(accessTokenKey());
    guestAuthed = false;
    updateHeaderAuthUI();
    return false;
  }

  // עדכון האינדיקציה בכותרת (מחובר/אנונימי) + כפתור התנתק
  function updateHeaderAuthUI() {
    const status = document.getElementById('cp-auth-status');
    // בכותרת לא מציגים "אנונימי": מושג פנימי, ולמבקר זה נראה כתווית שלילית.
    if (status) {
      status.textContent = guestAuthed ? 'מחובר' : '';
    }
    const logoutBtn = document.getElementById('cp-logout');
    if (logoutBtn) logoutBtn.style.display = guestAuthed ? 'inline-block' : 'none';
    // התחבר ⇒ הבאנר "רוצה מייל?" מיותר — הסתר אותו ✓
    const nudge = document.getElementById('cp-email-nudge');
    if (nudge && guestAuthed) nudge.style.display = 'none';
  }


  /**
   * 🔒 **R49 (09/10/2026) — בריחת תווים לכל טקסט שנכנס ל-HTML** ✗.
   * `businessName` הוא **דאטה של העסק** ✓ — והוא הוזרק לתוך `innerHTML` ✗ (גם בתוך `title="…"` ✗).
   * **חומרה (בכנות ✓):** כדי לנצל אותה צריך להשתלט על **שם האתר** ✓ — כלומר בעל העסק/אנחנו ✗ —
   * ולכן זו **XSS עצמית** ✗ ולא קפיצה בין לקוחות ✓. בכל זאת מתקנים ✓: זו אותה משפחה של
   * "אין לסמוך על דאטה בהזרקה ל-HTML" ✓, וזה יהפוך לחור אמיתי ברגע ששם אתר יגיע ממקור אחר ✗.
   * (שאר ההודעות מוצגות דרך `textContent` ✓ — שם אין צורך בבריחה ✓.)
   */
  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function createWidget(businessName) {
    const safeSiteName = escapeHtml(businessName);
    const el = document.createElement('div');
    el.id = 'cp-widget';
    el.setAttribute('data-theme', resolveTheme());
    el.innerHTML = widgetTemplate(safeSiteName, siteDomain, guestAuthed);
    document.body.appendChild(el);
    el.style.bottom = pos.bottom + 'px';
    el.style.zIndex = pos.zIndex;

    // שלב 3: כפתור "להמשיך כעסק" — מוצג למשתמש עסקי (isBusinessUser) שפותח את הווידג'ט.
    // לחיצה → קישור עמוק לאפליקציית העסקים (bizapp) → בורר "ממי" → שיחת עסק↔עסק.
    function showContinueAsBusinessButton() {
      if (!isBusinessUser || !businessId || !bizAppUrl) return;
      const row = document.getElementById('cp-input-row');
      if (!row || document.getElementById('cp-continue-as-business')) return;
      const btn = document.createElement('button');
      btn.id = 'cp-continue-as-business';
      btn.textContent = 'להמשיך כעסק';
      btn.title = 'להמשיך את השיחה כעסק (עסק↔עסק) באפליקציית העסקים';
      btn.style.cssText = 'display:block;width:100%;margin:8px 0;padding:10px;background:#2563EB;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;';
      btn.onclick = function () {
        // ⚠️ הביזאפ כבר מטפל בקישור עמוק ל-B2B: /inbox?dm=new&targetBusinessId=… (InboxPage).
        // אין צורך לבנות האנדלר חדש — רק להצביע לפורמט הנכון. הבורר "ממי" נקבע לפי העסק הפעיל.
        trackProduct('widget.continue_as_business_clicked', {});
        const deepLink = `${bizAppUrl}/inbox?dm=new&targetBusinessId=${encodeURIComponent(businessId)}`;
        window.open(deepLink, '_blank', 'noopener');
      };
      row.parentNode.insertBefore(btn, row);
      trackProduct('widget.continue_as_business_shown', {});
    }

    const tooltip = document.getElementById('cp-tooltip');
    const toggle = document.getElementById('cp-toggle');
    // הטולטיפ מוצג רק למשתמשים לא מחוברים — אם הוא לא קיים (משתמש מחובר), דלג
    if (tooltip) {
      toggle.addEventListener('mouseenter', () => {
        tooltip.style.bottom = (pos.bottom + 14) + 'px';
        tooltip.style.opacity = '1';
      });
      toggle.addEventListener('mouseleave', () => { tooltip.style.opacity = '0'; });
    }

    document.getElementById('cp-close').addEventListener('click', () => {
      document.getElementById('cp-window').classList.add('cp-hidden');
      if (window.YBCoordinator) window.YBCoordinator.setPanelOpen('chat', false);
    });
    toggle.addEventListener('click', () => {
      const w = document.getElementById('cp-window');
      if (w.classList.contains('cp-hidden')) {
        w.classList.remove('cp-hidden');
        if (tooltip) tooltip.style.opacity = '0';
        if (!guestAuthed && !guestSkipped) showAuthScreen();
        else if (!guestAuthed && guestSkipped) showEmailNudge();
        showContinueAsBusinessButton();

        document.dispatchEvent(new CustomEvent('ybwidget:open', { detail: { id: 'chat' } }));
        if (window.YBCoordinator) window.YBCoordinator.setPanelOpen('chat', true);
        // 📊 מדידת-מוצר: התוסף נפתח — vision/product-analytics.md §3.1.
        trackProduct('chat.entered', { source: 'widget', isNewConversation: widgetIsNewConversation });
        try {
          if (window.__sAnalytics && typeof window.__sAnalytics.track === 'function') {
            window.__sAnalytics.track('widget.open', {});
          }
        } catch {}
      } else {
        w.classList.add('cp-hidden');
        if (window.YBCoordinator) window.YBCoordinator.setPanelOpen('chat', false);
      }
    });
    document.addEventListener('ybwidget:open', function (e) {
      if (e.detail.id !== 'chat') { const w = document.getElementById('cp-window'); if (w) w.classList.add('cp-hidden'); }
    });
    document.getElementById('cp-send').addEventListener('click', sendMessage);
    document.getElementById('cp-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
    // נתיב 3: "התחבר עם Bidex" — רידיירקט למסך ההסכמה (רק אם הדומיין מאומת).
    const connectBtn = document.getElementById('cp-connect-bidex');
    if (connectBtn) {
      connectBtn.addEventListener('click', startConnect);
      // 📊 מדידת-מוצר: הכפתור הוצג.
      trackProduct('widget.connect_button_shown', {});
    }
    // צירוף קבצים (Phase 4) — פתיחת בורר הקבצים והעלאה
    const attachBtn = document.getElementById('cp-attach');
    const fileInput = document.getElementById('cp-file-input');
    attachBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (file) uploadAttachment(file);
      fileInput.value = '';
    });
    wireAuthScreen();

    // כפתור "קבל מייל על מענה" בכותרת — הקרס למשתמש אנונימי: אפשר להתחבר בכל רגע
    // ולקבל מייל כשהעסק עונה, גם אם עזב את הצ'אט.
    // זה פותר את הבעיה: המשתמש רוצה המשך/התראה אבל אין דרך להירשם אחרי שדילג.
    

    // כפתורי התנתקות (דיאלוג אישור) + ניקוי צ'אט + אינדיקציה ראשונית
    document.getElementById('cp-logout').addEventListener('click', promptLogout);
    document.getElementById('cp-logout-cancel').addEventListener('click', hideLogoutConfirm);
    document.getElementById('cp-logout-confirm-btn').addEventListener('click', doLogout);
    updateHeaderAuthUI();
  }

  // מצב תצוגה של חלק הכניסה — מקור אמת יחיד ✓. כל מצב מציג בדיוק מה שצריך,
  // ואף פעם לא מציג שני מסכים במקביל ✗ (הבאג: באנר "רוצה מייל?" + מסך התחברות יחד ✗).
  // 'auth'  = מסך התחברות (מייל/OTP/שם) — לא מחובר, לא דילג.
  // 'nudge' = באנר "רוצה לקבל את התשובה למייל?" — אנונימי שדילג (הצ'אט גלוי מתחת).
  // 'chat'  = צ'אט רגיל (מחובר, או אנונימי אחרי דילוג/שמירת מייל).
  function setAuthView(view) {
    const win = document.getElementById('cp-window');
    const screen = document.getElementById('cp-auth-screen');
    const nudge = document.getElementById('cp-email-nudge');

    const isAuth = view === 'auth';
    const isNudge = view === 'nudge';

    screen.style.display = isAuth ? 'flex' : 'none';
    if (nudge) nudge.style.display = isNudge ? 'flex' : 'none';
    // messages/input-row מוסתרים דרך המחלקה (CSS !important) — לא inline (שנעקף ✗).
    win.classList.toggle('cp-auth-mode', isAuth);
  }

  function showAuthScreen() {
    setAuthView('auth');
    // מסך ראשי גלוי, מסכי OTP/שם מוסתרים.
    const main = document.getElementById('cp-auth-main');
    const code = document.getElementById('cp-auth-code-step');
    const name = document.getElementById('cp-auth-name-step');
    if (main) main.style.display = 'flex';
    if (code) code.style.display = 'none';
    if (name) name.style.display = 'none';
    // שחרור שדה המייל — אחרי התנתקות הוא נשאר disabled (באג: אי אפשר לערוך מייל).
    const email = document.getElementById('cp-auth-email');
    if (email) { email.disabled = false; email.value = ''; }
    const otp = document.getElementById('cp-auth-otp');
    if (otp) otp.value = '';
    setAuthError('');
  }

  function dismissAuthScreen() {
    setAuthView('chat');
  }

  // באנר "רוצה לקבל את התשובה למייל?" — הדרך חזרה למייל לאנונימי שדילג.
  // מוצג אחרי דילוג, וגם בפתיחה מחדש כשהמכשיר כבר במצב "דילג" (אחרי רענון) ✓.
  function showEmailNudge() {
    setAuthView('nudge');
  }

  function setAuthError(msg) {
    document.getElementById('cp-auth-error').textContent = msg;
  }

  function wireAuthScreen() {
    const nameInput = document.getElementById('cp-auth-name');
    const readName = () => (nameInput ? nameInput.value.trim() : '');
    // מדידת השער (first-party) — מייל/אנונימי + שם, כדי לשפר המרות בשלב הקריטי הזה.
    const trackGate = (event, extra) => {
      try {
        if (window.__sAnalytics && typeof window.__sAnalytics.track === 'function') {
          window.__sAnalytics.track(event, extra);
        }
      } catch {}
    };

    const emailInput = document.getElementById('cp-auth-email');
    const otpInput = document.getElementById('cp-auth-otp');
    const mainStep = document.getElementById('cp-auth-main');
    const codeStep = document.getElementById('cp-auth-code-step');
    const nameStep = document.getElementById('cp-auth-name-step');
    const termsStep = document.getElementById('cp-auth-terms-step');
    const skipBtn = document.getElementById('cp-auth-skip');
    const loginBtn = document.getElementById('cp-auth-login');
    const verifyBtn = document.getElementById('cp-auth-verify');
    const deliveryChk = document.getElementById('cp-consent-delivery');
    const termsChk = document.getElementById('cp-consent-terms');
    const codeSkipBtn = document.getElementById('cp-auth-code-skip');
    const readEmail = () => (emailInput ? emailInput.value.trim() : '');
    // טוקן שנשמר בין שלב הקוד לשלב השם (הזרימה: מייל → OTP → שם → כניסה) ✓
    let pendingAuth = null;

    // OTP: שליחת קוד בתוך הצ'אט עצמו — בלי popup ובלי דף נוסף ✓
    loginBtn.onclick = async () => {
      const email = readEmail();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setAuthError('נא להזין כתובת מייל תקינה');
        return;
      }
      setAuthError('');
      trackGate('auth_continue_click', { email });
      // 🔧 (15/10): ודא שהשיחה + guestToken קיימים לפני שליחה — אחרת שולחים
      // guestToken=undefined והשרת מדלג על שמירת visitorEmail (race אמיתי ✗ ⇒ הבטחה נשברת).
      await ensureConversation();
      fetch(`${PLATFORM_URL}/api/guest-auth/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, guestToken, anonId: readAnonId(), step: 'gate' }),
      })
        .then((r) => r.json().then((d) => ({ ok: r.ok, data: d })))
        .then(({ ok, data }) => {
          // 🔒 מגבלת שליחה — הודעה ברורה במקום "קוד נשלח" ✗ (שלא ירגיש שבור)
          if (data && data.throttled) {
            setAuthError(data.message || 'כבר שלחנו קוד — חכה דקה ונסה שוב');
            return;
          }
          if (!ok && data && data.error) {
            setAuthError(data.error);
            return;
          }
          // מסך התחברות מלא (מייל → קוד → שם) — אין מצב "שמור מייל" נפרד ✗.
          emailInput.disabled = true;
          mainStep.style.display = 'none';
          codeStep.style.display = 'flex';
          otpInput.value = '';
          otpInput.focus();
        })
        .catch(() => setAuthError('שגיאה בשליחת הקוד, נסה שוב'));
    };

    // OTP: שדה יחיד, ספרות בלבד. אימות רק בלחיצת "אמת" — אחרי סימון הצ'קבוקסים (חוק הספאם).
    function updateVerifyEnabled() {
      const ready = otpInput.value.length === 6;
      if (verifyBtn) verifyBtn.disabled = !ready;
    }
    otpInput.addEventListener('input', () => {
      otpInput.value = otpInput.value.replace(/\D/g, '').slice(0, 6);
      setAuthError('');
      updateVerifyEnabled();
    });
    if (deliveryChk) deliveryChk.addEventListener('change', updateVerifyEnabled);
    function updateTermsEnabled() {
      const ready = !!termsChk && termsChk.checked;
      const saveBtn = document.getElementById('cp-auth-terms-save');
      if (saveBtn) saveBtn.disabled = !ready;
    }
    if (termsChk) termsChk.addEventListener('change', updateTermsEnabled);

    async function finishAuthWithTerms() {
      const token = (pendingAuth && pendingAuth.accessToken) || null;
      try {
        await fetch(`${PLATFORM_URL}/api/guest-auth/consent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ termsAccepted: true, emailConsent: !!deliveryChk && deliveryChk.checked }),
        });
      } catch {}
      if (pendingAuth && pendingAuth.name) {
        applyAuthToken(pendingAuth);
        maybeStampFirstParty();
        return;
      }
      termsStep.style.display = 'none';
      nameStep.style.display = 'flex';
      if (skipBtn) skipBtn.style.display = 'none';
    }

    if (termsChk) termsChk.addEventListener('change', updateVerifyEnabled);
    if (verifyBtn) verifyBtn.onclick = verifyOtp;

    function verifyOtp() {
      const code = otpInput.value;
      setAuthError('');
      fetch(`${PLATFORM_URL}/api/guest-auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: readEmail(), code, guestToken, businessId, anonId: readAnonId(), emailConsent: false, termsAccepted: false }),
      })
        .then((r) => r.json().then((d) => ({ ok: r.ok, data: d })))
        .then(({ ok, data }) => {
          if (!ok || !data.accessToken) {
            setAuthError((data && data.error) || 'קוד שגוי או פג תוקף');
            otpInput.value = '';
            otpInput.focus();
            return;
          }
          // 🔧 (18/10): אם כבר יש שם שמור — נכנסים ישר לצ'אט, בלי לשאול שם שוב ושוב ✓.
          if (data.termsRequired) {
            pendingAuth = data;
            codeStep.style.display = 'none';
            termsStep.style.display = 'flex';
            updateTermsEnabled();
            return;
          }
          if (data.name) {
            applyAuthToken(data);
            maybeStampFirstParty();
            return;
          }
          // שלב 3 — שם (אחרי אימות): שומרים את הטוקן ומבקשים שם לפני כניסה לשיחה ✓
          pendingAuth = data;
          codeStep.style.display = 'none';
          nameStep.style.display = 'flex';
          if (skipBtn) skipBtn.style.display = 'none';
        })
        .catch(() => setAuthError('שגיאה באימות הקוד, נסה שוב'));
    }

    // שלב 3 — שם: נשמר בפרופיל הגלובלי (PUT /me) + על השיחה (visitor-name), ואז נכנסים.
    // "דלג" = שם ריק ⇒ נכנס בלי שם. "שנה מייל" חוזר לשלב המייל (באג 2/3/4 — היה תקוע).
    async function finishAuthWithName(name) {
      if (name) {
        // עדכון הפרופיל הגלובלי — עם accessToken (הקוקי לא נשלח cross-origin ⇒ 401 ✗).
        const token = (pendingAuth && pendingAuth.accessToken) || null;
        await fetch(`${PLATFORM_URL}/api/guest-auth/me`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, accessToken: token }),
        }).catch(() => {});
        // אין קריאת visitor-name: אחרי verify-otp ה-claim כבר קישר את השיחה, והשם מגיע
        // מהפרופיל הגלובלי — הגישה ל-guestToken הישן החזירה 404 "שיחה לא נמצאה" ✗.
      }
      trackGate('auth_name_submit', { name });
      if (pendingAuth) {
        applyAuthToken(pendingAuth);
        maybeStampFirstParty();
      }
    }
    // חזרה לשלב המייל — מאפשר לשנות מייל מכל שלב (קוד/שם).
    function backToEmail() {
      codeStep.style.display = 'none';
      termsStep.style.display = 'none';
      nameStep.style.display = 'none';
      otpInput.value = '';
      if (deliveryChk) deliveryChk.checked = false;
      if (termsChk) termsChk.checked = false;
      updateVerifyEnabled();
      emailInput.disabled = false;
      mainStep.style.display = 'flex';
      setAuthError('');
    }
    document.getElementById('cp-auth-terms-save').onclick = () => finishAuthWithTerms();
    document.getElementById('cp-auth-name-save').onclick = () => finishAuthWithName(readName());
    document.getElementById('cp-auth-name-skip').onclick = () => finishAuthWithName('');
    document.getElementById('cp-auth-back').onclick = backToEmail;
    document.getElementById('cp-auth-name-back').onclick = backToEmail;

    function skipToAnonymous() {
      trackGate('auth_skip_click', {});
      trackGate('widget.anonymous', {});
      // זכור שהמשתמש בחר "להתחברות מאוחר יותר" — אל תציע שוב אחרי כל הודעה
      guestSkipped = true;
      sessionStorage.setItem(guestSkippedKey(), '1');
      dismissAuthScreen();
      // באנר החרטה — מציע להכניס מייל מיד אחרי שבחרו "בלי מייל" ✓
      showEmailNudge();
    }
    document.getElementById('cp-auth-skip').onclick = skipToAnonymous;
    if (codeSkipBtn) codeSkipBtn.onclick = skipToAnonymous;

    // באנר "רוצה לקבל את התשובה למייל?" — קבוע (בלי ✕): הדרך חזרה למייל חייבת להישאר זמינה ✓.
    // נעלם אוטומטית רק אחרי התחברות (updateHeaderAuthUI).
    document.getElementById('cp-email-nudge-yes').onclick = () => {
      trackGate('email_nudge_yes_click', {});
      // "הוסף מייל" מחזיר למסך הראשי (בלי הבאנר).
      showAuthScreen();
    };
  }

  // מצרף תצוגת קבצים להודעה (תמונה = תמונה קטנה, קובץ = קישור הורדה)
  function renderAttachments(msg, el) {
    const atts = msg.attachments || [];
    if (!atts.length) return;
    atts.forEach((att) => {
      const isImage = (att.mimeType || '').startsWith('image/');
      if (isImage) {
        const a = document.createElement('a');
        a.className = 'cp-msg-attach';
        a.href = att.url;
        a.target = '_blank';
        a.rel = 'noopener';
        const loader = document.createElement('div');
        loader.className = 'cp-img-loader';
        a.appendChild(loader);
        const img = document.createElement('img');
        img.src = att.url;
        img.alt = att.fileName || 'תמונה';
        img.onload = () => loader.remove();
        img.onerror = () => {
          loader.remove();
          // 📊 מדידת-מוצר: קובץ חסר (fallback הופעל) — vision/product-analytics.md.
          trackProduct('widget.file_missing', { fileId: att.id, mimeType: att.mimeType, fileName: att.fileName });
          // קובץ חסר ב-R2 ⇒ placeholder "הקובץ הוסר" (לא תמונה שבורה ✗).
          a.removeAttribute('href');
          a.removeAttribute('target');
          a.style.cursor = 'default';
          img.src = fileRemovedPlaceholder(att.url);
          img.onerror = null;
        };
        a.appendChild(img);
        el.appendChild(a);
      } else {
        const a = document.createElement('a');
        a.className = 'cp-msg-file';
        a.href = att.url;
        a.target = '_blank';
        a.rel = 'noopener';
        a.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>';
        const span = document.createElement('span');
        span.textContent = att.fileName || 'קובץ';
        a.appendChild(span);
        el.appendChild(a);
      }
    });
  }

  // מצרף כפתורי quick-reply לתוך בועת ההודעה (עטופים יחד עם ההודעה).
  // הכפתורים מוצמדים להודעה של הבוט שאליה הם שייכים — כמו בוואטסאפ/טלגרם.
  function renderButtonsInto(el, buttons) {
    if (!buttons || !buttons.length) return;
    const box = document.createElement('div');
    box.className = 'cp-msg-buttons';
    buttons.forEach((btn) => {
      const b = document.createElement('button');
      b.className = 'cp-quick-btn';
      b.textContent = btn.label;
      b.onclick = () => {
        if (!socket || !conversationId) return;
        socket.emit('message:button', { conversationId, value: btn.value });
        // אנליטיקה (first-party, בלי עוגיות): איזו אפשרות המבקר בחר.
        // לא חוסם את הזרימה — אם המדידה לא נטענה (אתר בלי data-analytics), פשוט מדלגים.
        try {
          if (window.__sAnalytics && typeof window.__sAnalytics.track === 'function') {
            window.__sAnalytics.track('quick_reply_click', { label: btn.label, value: btn.value });
          } else {
            // 🔍 M19 דיאגנוסטיקה: מבדיל "SDK לא מוכן" (דילוג שקט) מ"נשלח ונשמט".
            console.warn('[analytics] __sAnalytics לא מוכן ברגע הקליק — quick_reply_click נדלג');
          }
        } catch {}
        // השבת את כל הכפתורים בבועה אחרי בחירה (כמו בוואטסאפ/טלגרם)
        box.querySelectorAll('.cp-quick-btn').forEach((x) => (x.disabled = true));
      };
      box.appendChild(b);
    });
    el.appendChild(box);
  }

  // האם ההודעה "נקראה" ע"י העסק? (VV-read) — לפי readAt או businessLastReadAt
  function isMessageRead(msg) {
    if (msg.readAt) return true;
    if (businessLastReadAt && msg.createdAt) {
      return new Date(msg.createdAt).getTime() <= new Date(businessLastReadAt).getTime();
    }
    return false;
  }

  // הכובע של ההודעה — נגזר מ-authorKind + isBot (רניימ sender → authorKind, שלב 2).
  function senderOf(msg) {
    if (msg.authorKind === 'BUSINESS') return msg.isBot ? 'BOT' : 'BUSINESS';
    return 'VISITOR'; // PRIVATE (אורח/צרכן) או חסר (לפני זיהוי)
  }

  function appendMessage(msg) {
    // 🔧 (07/12) — דדופ (Idempotent Consumer): כשגם ה-fetch וגם ה-emit מביאים את אותה
    // הודעה (at-least-once), מציגים פעם אחת בלבד.
    if (msg.id && document.querySelector('#cp-messages [data-msg-id="' + msg.id + '"]')) return;
    const el = document.createElement('div');
    el.className = 'cp-msg cp-msg--' + senderOf(msg).toLowerCase();
    el.dataset.msgId = msg.id || '';
    // ציטוט ריפליי (MSG-01) — בראש הבועה, לחיצה גוללת למקור ✓
    if (msg.replyTo) renderReplyQuote(el, msg.replyTo);
    el.appendChild(document.createTextNode(msg.content));
    renderAttachments(msg, el);
    // אם ההודעה (של הבוט) נושאת כפתורים — הצמד אותם בתוך אותה בועה
    if (msg.buttons && msg.buttons.length) renderButtonsInto(el, msg.buttons);
    // checkmark (V-sent ✓ / VV-read ✓✓) — רק על הודעות האורח
    if (senderOf(msg) === 'VISITOR') {
      el.dataset.createdAt = msg.createdAt || '';
      const tick = document.createElement('span');
      tick.className = 'cp-msg-tick';
      const read = isMessageRead(msg);
      tick.textContent = read ? '✓✓' : '✓';
      if (read) tick.classList.add('cp-read');
      el.appendChild(tick);
    }
    // תפריט "השב" — קליק-ימני / לחיצה ארוכה ✓ (UI נקי: אין כפתור גלוי ✗)
    attachReplyMenu(el, msg);
    const container = document.getElementById('cp-messages');
    container.appendChild(el);
    container.scrollTop = container.scrollHeight;
  }

  // עדכון סמני ✓ → ✓✓ כשהעסק מסמן "נקרא" בזמן-אמת
  function updateTicks(readAt) {
    const container = document.getElementById('cp-messages');
    if (!container) return;
    const readTime = new Date(readAt).getTime();
    container.querySelectorAll('.cp-msg--visitor').forEach((el) => {
      const tick = el.querySelector('.cp-msg-tick');
      if (!tick) return;
      const createdAt = el.dataset.createdAt;
      if (createdAt && new Date(createdAt).getTime() <= readTime) {
        tick.textContent = '✓✓';
        tick.classList.add('cp-read');
      }
    });
  }

  // מנקה את תצוגת ההודעות
  function clearMessages() {
    const container = document.getElementById('cp-messages');
    if (container) container.innerHTML = '';
  }

  // מציג מחדש את כל ההודעות (לאחר מיזוג/התחברות)
  function renderHistory(messages) {
    clearMessages();
    (messages || []).forEach(appendMessage);
  }

  // ── ריפליי (MSG-01) ──────────────────────────────────────────────────────
  let replyTarget = null;
  let activeReplyMenu = null;

  function senderNameFor(msg) {
    if (!msg) return 'עסק';
    if (senderOf(msg) === 'VISITOR') return 'את/ה';
    if (senderOf(msg) === 'BOT') return 'בוט';
    return 'עסק';
  }

  function renderReplyQuote(el, replyTo) {
    const q = document.createElement('div');
    q.className = 'cp-msg-quote';
    q.title = 'עבור להודעה המקורית';
    const label = replyTo.senderLabel ? replyTo.senderLabel + ' · ' : '';
    q.textContent = '↩ ' + label + senderNameFor(replyTo) + ': ' + replyTo.content;
    q.addEventListener('click', (e) => { e.stopPropagation(); scrollToMessage(replyTo.id); });
    el.appendChild(q);
  }

  function scrollToMessage(id) {
    const container = document.getElementById('cp-messages');
    const target = container && container.querySelector('[data-msg-id="' + id + '"]');
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    target.classList.add('cp-msg--flash');
    setTimeout(() => target.classList.remove('cp-msg--flash'), 1400);
  }

  function attachReplyMenu(el, msg) {
    el.addEventListener('contextmenu', (e) => { e.preventDefault(); openReplyMenu(e.clientX, e.clientY, msg); });
    // לחיצה ארוכה (מובייל) — iOS לא מפעיל contextmenu על נגיעה ✗
    let pressTimer = null;
    el.addEventListener('touchstart', (e) => {
      const t = e.touches && e.touches[0];
      pressTimer = setTimeout(() => openReplyMenu(t ? t.clientX : 0, t ? t.clientY : 0, msg), 500);
    }, { passive: true });
    el.addEventListener('touchend', () => clearTimeout(pressTimer));
    el.addEventListener('touchmove', () => clearTimeout(pressTimer));
  }

  function openReplyMenu(x, y, msg) {
    closeReplyMenu();
    const menu = document.createElement('div');
    menu.className = 'cp-msg-menu';
    const reply = document.createElement('button');
    reply.textContent = '↩ השב';
    reply.addEventListener('click', () => { closeReplyMenu(); startReply(msg); });
    menu.appendChild(reply);
    const host = document.getElementById('cp-widget');
    if (!host) return;
    host.appendChild(menu);
    menu.style.left = Math.max(4, Math.min(x, window.innerWidth - 140)) + 'px';
    menu.style.top = Math.max(4, Math.min(y, window.innerHeight - 60)) + 'px';
    activeReplyMenu = menu;
    setTimeout(() => document.addEventListener('click', closeReplyMenu, { once: true }), 0);
  }

  function closeReplyMenu() {
    if (activeReplyMenu) { activeReplyMenu.remove(); activeReplyMenu = null; }
  }

  function startReply(msg) {
    replyTarget = msg;
    showReplyBanner(msg);
  }

  function showReplyBanner(msg) {
    const row = document.getElementById('cp-input-row');
    let banner = document.getElementById('cp-reply-banner');
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'cp-reply-banner';
      row.parentNode.insertBefore(banner, row);
    }
    banner.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = '↩ משיב ל' + senderNameFor(msg) + ': ' + (msg.content || '').slice(0, 80);
    const close = document.createElement('button');
    close.textContent = '✕';
    close.title = 'בטל';
    close.addEventListener('click', cancelReply);
    banner.appendChild(span);
    banner.appendChild(close);
    banner.style.display = 'flex';
  }

  function cancelReply() {
    replyTarget = null;
    const banner = document.getElementById('cp-reply-banner');
    if (banner) banner.style.display = 'none';
  }


  // העלאת קובץ מצורף (Phase 4) — multipart/form-data ל-/api/attachments.
  // הקובץ נשלח ל-S3/R2 בשרת, נוצרת הודעה עם ה-Attachment, והאירוע message:new
  // חוזר דרך ה-socket (אז אין צורך להוסיף את ההודעה ידנית כאן).
  async function uploadAttachment(file) {
    if (!conversationId) return;
    const attachBtn = document.getElementById('cp-attach');
    const uploading = document.getElementById('cp-uploading');
    const errBox = document.getElementById('cp-attach-error');
    errBox.style.display = 'none';
    attachBtn.disabled = true;
    uploading.style.display = 'flex';
    try {
      const fd = new FormData();
      fd.append('conversationId', conversationId);
      // 🔒 R5: השרת מאמת את הטוקן מול השיחה (מ-R5) — בלעדיו כל מי שהחזיק conversationId
      // יכול היה להעלות קובץ לשיחה של מישהו אחר ✗. הטוקן הזה הוא בדיוק מה שמזהה את השיחה ✓.
      if (guestToken) fd.append('guestToken', guestToken);
      fd.append('file', file);
      // sender לא נשלח — ברירת המחדל בשרת היא VISITOR (מתאים ל-widget)
      const res = await fetch(`${PLATFORM_URL}/api/attachments/upload`, {
        method: 'POST',
        body: fd,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'שגיאה בהעלאת הקובץ');
      // ההודעה תגיע דרך socket 'message:new' — אין צורך להוסיף ידנית
    } catch (err) {
      errBox.textContent = err.message;
      errBox.style.display = 'block';
    } finally {
      attachBtn.disabled = false;
      uploading.style.display = 'none';
    }
  }

    async function sendMessage() {
      const input = document.getElementById('cp-input');
      const content = input.value.trim();
      if (!content) return;
      // 🔬 דיאגנוסטיקה (מחקר) — נקודת ההחלטה הראשונה: מצב האימות + השיחה + הסוקט ברגע השליחה.
      debugLog('[diag][send] enter', { guestAuthed, guestSkipped, conversationId, guestToken: !!guestToken, socketConnected: !!socket?.connected });

      // אין שליחה בלי החלטה: או התחברות, או בחירה מפורשת ב"אני רק רוצה לשאול — בלי התחברות".
      // (קודם ההודעה נשלחה **ואז** הוצג מסך ההרשמה — כלומר אפשר היה לשלוח כאנונימי בלי לבחור.)
      if (!guestAuthed && !guestSkipped) {
        debugLog('[diag][send] gate-dropped (no auth, no skip)');
        showAuthScreen();
        return;
      }

      // 🔒 תיקון "ליד נופל" (10/10/2026): מוודאים שהשיחה **וה-socket** מוכנים לפני השליחה ✗.
      // אחרי התנתקות ה-socket עלול להחזיק auth ישן ⇒ 403 "אין הרשאה". לכן תמיד מרעננים
      // את השיחה ואת ה-auth לפני השליחה (connectSocket הוא no-op אם ה-auth זהה ✓).
      // 📊 מדידת-מוצר: הודעה נשלחה + האם היא הראשונה (יצרה את השיחה) — לפני ensureConversation.
      trackProduct('chat.message_sent', { isFirstMessage: !conversationId });
      // 🔑 (16/12) ניקוי אופטימי: מרוקן את השדה מיד (סינכרוני), לא אחרי ה-async.
      // תחת עומס ה-async (ensureConversation + waitForSocketConnected) מתעכב ⇒ השדה לא מתרוקן בזמן
      // ⇒ בדיקות toHaveValue('') נכשלות (demo-data + denormalization-trigger).
      input.value = '';
      try {
        await ensureConversation();
        connectSocket();
        if (!socket.connected) await waitForSocketConnected();
        // 🔬 דיאגנוסטיקה: אם הסוקט לא מחובר כאן — ה-emit ייבלע (ליד-נופל) ⇒ השורש.
        debugLog('[diag][send] emit', { conversationId, connected: socket?.connected, contentLen: content.length });
        if (!socket?.connected) console.error('[diag][send] emit-on-disconnected-socket', { conversationId });
        socket.emit('message:send', { conversationId, content, replyToMessageId: replyTarget ? replyTarget.id : undefined });
      } catch (err) {
        // 🔬 דיאגנוסטיקה (מחקר) — לוכד את השלב המדויק שנכשל. `watch()` בבדיקה לוכד console.error.
        console.error('[diag][send] FAILED', { connected: socket?.connected, conversationId, hasToken: !!guestToken, err: (err && err.message) || String(err) });
        // השליחה נכשלה — מחזירים את הטקסט (לא מאבדים את הודעת המבקר).
        if (!input.value) input.value = content;
        throw err;
      }
      // 📊 מדידת-מוצר: הודעה נשלחה — vision/product-analytics.md §3.1 (hasEmail = הצלבה אנונימי/מזוהה).
      try {
        if (window.__sAnalytics && typeof window.__sAnalytics.track === 'function') {
          window.__sAnalytics.track('widget.msg_sent', { hasEmail: !!guestAuthed });
        }
      } catch {}
      cancelReply();
    }

    // --- Quick-reply buttons (bot flow) ---
    // מצמיד את הכפתורים להודעה האחרונה של הבוט (עטופים יחד עם ההודעה),
    // במקום אזור כפתורים נפרד בתחתית. אם אין הודעת בוט אחרונה — יוצר בועה חדשה.
    function renderButtons(buttons) {
      if (!buttons || !buttons.length) return;
      const container = document.getElementById('cp-messages');
      const msgs = container.querySelectorAll('.cp-msg--bot');
      let target = msgs.length ? msgs[msgs.length - 1] : null;
      if (!target) {
        // אין הודעת בוט אחרונה — צור בועה ריקה של בוט עם הכפתורים בלבד
        target = document.createElement('div');
        target.className = 'cp-msg cp-msg--bot';
        container.appendChild(target);
      }
      renderButtonsInto(target, buttons);
      container.scrollTop = container.scrollHeight;
    }


    function renderTransfer() {
      const box = document.getElementById('cp-buttons');
      box.innerHTML = '<button id="cp-transfer" disabled>🗣 עוברים לנציג אנושי...</button>';
      document.getElementById('cp-input-row').style.display = 'none'; // לא לכתוב הודעות — נציג מטפל
    }


  function loadScript(src) {
    return new Promise((resolve) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      document.head.appendChild(s);
    });
  }

  // יוצר (או מחזיר) שיחה — משמש ב-init, אחרי "נקה צ'אט" ולפני שליחת הודעה
  // 🔒 דה-דופ של קריאות מקבילות ✓ (10/10/2026): בלי זה, init ו-sendMessage שמתחרים
  // על "אין שיחה עדיין" יוצרים **שתי שיחות** ✗ (אחת ריקה ואחת אמיתית — רעש באינבוקס).
  let ensureConversationInFlight = null;

  // מסך חסימה (M11) — העסק חסם את המבקר, או המבקר חסם את העסק ✓
  function renderBlocked(err) {
    const direction = err && err.direction === 'you_blocked' ? 'you_blocked' : 'blocked_you';
    const email = (err && err.email) || '';
    const app = escapeHtml(appUrl);
    const messages = document.getElementById('cp-messages');
    if (messages) {
      if (direction === 'blocked_you') {
        messages.innerHTML =
          '<div style="padding:16px;text-align:center">' +
          '<div style="font-weight:700;margin-bottom:8px">העסק חסם הודעות ממך</div>' +
          (email ? '<div style="font-size:12px;color:#666;margin-bottom:12px" dir="ltr">' + escapeHtml(email) + '</div>' : '') +
          '<a href="' + app + '/app" target="_blank" rel="noopener" style="color:#2563eb">למעבר לשיחה באתר Bidex</a>' +
          '</div>';
      } else {
        messages.innerHTML =
          '<div style="padding:16px;text-align:center">' +
          '<div style="font-weight:700;margin-bottom:8px">חסמת עסק זה ואינך יכול לשלוח לו הודעות</div>' +
          '<a href="' + app + '/app/profile" target="_blank" rel="noopener" style="color:#2563eb">לצפייה בשיחה ולשינוי סטטוס החסימה</a>' +
          '</div>';
      }
    }
    const inputRow = document.getElementById('cp-input-row');
    if (inputRow) inputRow.style.display = 'none';
    const emailNudge = document.getElementById('cp-email-nudge');
    if (emailNudge) emailNudge.style.display = 'none';
  }

  async function ensureConversation() {
    if (conversationId && guestToken) return;
    if (ensureConversationInFlight) return ensureConversationInFlight;
    ensureConversationInFlight = (async () => {
      // 🔒 retry אחד על כשל-רשת (NS_BINDING_ABORTED — keep-alive stale דרך Railway edge).
      // POST /api/conversations idempotent (מקבץ לפי businessId+consumerUserId) ⇒ retry לא יוצר כפילות ✓.
      let convRes;
      for (let attempt = 0; ; attempt++) {
        try {
          convRes = await fetch(`${PLATFORM_URL}/api/conversations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ businessId, source: window?.__BIDEX_SOURCE__ || undefined, accessToken: accessToken || undefined }),
          });
          break;
        } catch (e) {
          if (attempt >= 1) throw e; // ניסינו פעמיים — נכנעים (שלא נתקע)
          debugLog('[diag][send] ensureConversation retry', { attempt, err: (e && e.message) || String(e) });
          await new Promise((r) => setTimeout(r, 300));
        }
      }
      // 🔒 M11: חסימה — מסך ברור (לא שגיאה גנרית) ✓
      if (convRes.status === 403) {
        const err = await convRes.json().catch(() => ({}));
        if (err.code === 'blocked') {
          renderBlocked(err);
          return;
        }
      }
      const conv = await convRes.json();
      conversationId = conv.id;
      guestToken = conv.guestToken;
      if (guestToken) writeGuestToken(guestToken);
    })().finally(() => { ensureConversationInFlight = null; });
    return ensureConversationInFlight;
  }

  // ממתין שהחיבור ל-socket יושלם (עם תקרת זמן — לא תוקעים את ה-UI ✗).
  // 🔒 "ליד נופל": emit לפני החיבור אובד כשהשרת מאמת את ה-token בהתחברות ✗.
  function waitForSocketConnected() {
    if (socket && socket.connected) return Promise.resolve();
    return new Promise((resolve) => {
      const onConnect = () => resolve();
      socket.once('connect', onConnect);
      setTimeout(() => {
        socket.off('connect', onConnect);
        debugLog('[diag][send] wait-socket timeout (5s) — best-effort emit');
        resolve(); // best-effort: גם אם החיבור נכשל — לא חוסמים לנצח ✓
      }, 5000);
    });
  }

  // חיבור (או חיבור מחדש) ל-socket עם ה-guestToken הנוכחי.
  // ⚠️ לא יוצרים socket חדש: יצירת מופע נוסף בזמן שיש polling באוויר על הקודם
  // מייצרת בקשה עם sid מת → 400 בקונסולה. מעדכנים auth על אותו socket.
  function connectSocket() {
    if (socket) {
      // ⚠️ מחברים מחדש גם כשה**טוקן** השתנה ✓ — התחברות בזמן שהשיחה פתוחה חייבת לרענן את
      // הזהות בשרת ✓, אחרת המשתמש **מחובר** אבל ההודעות שלו נשלחות כאנונימי ✗ (בדיוק מה שנאסר ✓).
      const sameAuth =
        socket.auth && socket.auth.guestToken === guestToken && socket.auth.accessToken === (accessToken || undefined);
      if (socket.connected && sameAuth) return;
      socket.auth = { guestToken, accessToken: accessToken || undefined };
      socket.disconnect();
      socket.connect();
      return;
    }

    // transports: WebSocket ראשון (מהיר, אומת מול Railway — לא חסום), polling כרשת ביטחון.
    // ⚠️ **אין הצהרות בחוזה** ✗ (09/10/2026): `businessId` הוסר מ-auth של ה-socket ✓ — השרת
    // גוזר את האתר **מהשיחה** של ה-`guestToken` ✓ (במקום הצהרה שאפשר היה לזייף כדי לעקוף
    // את נעילת הדומיין ✗). נשארו כאן **טוקנים בלבד** ✓.
    socket = window.io(PLATFORM_URL, { auth: { guestToken, accessToken: accessToken || undefined }, transports: ['websocket', 'polling'] });
    // 🔬 דיאגנוסטיקה (מחקר) — מחזור החיים של הסוקט: כשל handshake/התנתקות הם נקודת כשל
    // נסתרת (emit ליד-נופל אובד בשקט). בלי הלוגים האלה אי-אפשר להבחין "לא נשלח" מ"לא התחבר".
    socket.on('connect', () => debugLog('[diag][socket] connect', { guestToken: !!guestToken }));
    socket.on('connect_error', (e) => {
      debugLog('[diag][socket] connect_error', e && e.message);
      console.error('[diag][socket] connect_error', e && e.message);
    });
    socket.on('disconnect', (reason) => debugLog('[diag][socket] disconnect', reason));
    socket.on('message:new', (msg) => {
      // 🔬 דיאגנוסטיקה (מחקר, לא התנהגות): סמן קליטה — להצלבה עם מונה השרת (H4/H5).
      debugLog('[widget][message:new]', msg.id, (msg.content || '').slice(0, 24));
      appendMessage(msg);
      markVisitorRead();
    });
    // ⭐ (10/12) — מסירה אמינה: היסטוריה בהצטרפות (replay מהשרת). מחליף את ה-fetch-retry
    // (חלון 5s) בדחיפה אמינה ברגע ההצטרפות. dedup ב-appendMessage מונע כפילות מול emit ✓.
    socket.on('conversation:replay', (messages) => {
      (messages || []).forEach(appendMessage);
      markVisitorRead();
    });
    // 🔄 (15/10): שם שנאסף עכשיו בשיחה ⇒ באנר "עדכן את השם שלי" בזמן-אמת,
    // בלי רענון/claim ✗ (קודם הבאנר הוצג רק בטעינה הראשונה של השיחה ✗).
    socket.on('offer-save-name', (name) => {
      if (name) showNameSaveBanner(name);
    });
    // שגיאה מהשרת — למשל **העסק הושבת** (`site_inactive`). בלי handler הזה ההודעה
    // נעלמת בשקט: תיבת הכתיבה מתרוקנת ואין שום חיווי למבקר ✗.
    socket.on('error', (err) => {
      const text = (err && err.message) || 'שגיאה בשליחת הודעה';
      appendMessage({ conversationId, content: '⚠️ ' + text, sender: 'BOT' });
      if (err && err.code === 'site_inactive') {
        // מחלקה על החלון ולא inline — כי לשורת הכתיבה יש display:flex !important ✓
        const win = document.getElementById('cp-window');
        if (win) win.classList.add('cp-inactive');
      }
    });
    socket.on('flow:update', (state) => {
      if (state.transferToAgent) { renderTransfer(); return; }
      renderButtons(state.buttons || []);
    });
    // העסק סימן את השיחה כ"נקראה" — עדכן ✓ → ✓✓ בזמן-אמת
    socket.on('conversation:read', (data) => {
      if (!data || data.conversationId !== conversationId) return;
      businessLastReadAt = data.readAt;
      updateTicks(data.readAt);
    });
    // נוכחות רכה (02/12): heartbeat כל ~2.5 דק' — השרת מעדכן lastSeenAt ב-DB.
    // הסף (6 דק') רחב מהמרווח כדי לסבול throttling של טאב ברקע ונפילת רשת ✓.
    setInterval(() => {
      if (socket && socket.connected) socket.emit('guest:ping');
    }, 150000);
  }

  // מסמן שהלקוח קרא את ההודעה — מעדכן visitorLastReadAt (כדי שהעסק יראה ✓✓)
  function markVisitorRead() {
    if (!guestToken) return;
    try {
      fetch(`${PLATFORM_URL}/api/conversations/visitor-read/${encodeURIComponent(guestToken)}`, {
        method: 'POST',
      });
    } catch {}
  }

  /**
   * מדידה (אנליטיקס) — דולקת כברירת מחדל. נטענת inline (window.__bidexStartAnalytics)
   * ולא דרך loader נפרד, כדי שהקובץ-המלא יהיה self-contained. הכתובת מגיעה מהשרת
   * (`business.analyticsEndpoint`) ולא מה-HTML, כך שאין דומיין של שירות פנימי בהטמעה.
   */
  function loadAnalytics(tag, serverEndpoint) {
    const endpoint = serverEndpoint || tag.dataset.analyticsEndpoint;
    if (!endpoint) return; // אין endpoint בסביבה הזו ⇒ המדידה פשוט לא פעילה
    try {
      if (typeof window.__bidexStartAnalytics === 'function') {
        window.__bidexStartAnalytics(tag.dataset.token || '', endpoint);
      }
    } catch (e) { /* מדידה מבודדת — כשל במדידה לא מפיל את הצ'אט */ }
  }

  // ===== נתיב 3: "התחבר עם Bidex" — PKCE + redirect + exchange (vision/identity-architecture.md §6) =====
  function b64url(bytes) {
    let s = '';
    for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function generateVerifier() {
    const bytes = new Uint8Array(32);
    crypto.getRandomValues(bytes);
    return b64url(bytes);
  }
  async function pkceChallenge(verifier) {
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
    return b64url(new Uint8Array(hash));
  }

  async function startConnect() {
    if (!siteDomain) return; // נתיב 3 כבוי לאתר בלי דומיין מאומת ✗
    // 📊 מדידת-מוצר: המשתמש לחץ על כפתור החיבור.
    trackProduct('widget.connect_start', {});
    try { if (window.__sAnalytics && typeof window.__sAnalytics.track === 'function') window.__sAnalytics.track('widget.connect_start', {}); } catch {}
    const state = crypto.randomUUID();
    const verifier = generateVerifier();
    const challenge = await pkceChallenge(verifier);
    // redirectUri = הדומיין הנוכחי + הנתיב (ללא query) — חייב להיות זהה בין mint ל-exchange ✓
    const redirectUri = window.location.origin + window.location.pathname;
    sessionStorage.setItem('cp_connect', JSON.stringify({ state, verifier, businessId, redirectUri }));
    const url = `${appUrl}/connect?businessId=${encodeURIComponent(businessId)}&state=${encodeURIComponent(state)}&redirect_uri=${encodeURIComponent(redirectUri)}&code_challenge=${encodeURIComponent(challenge)}`;
    window.location.href = url;
  }

  async function handleConnectReturn() {
    const q = new URLSearchParams(window.location.search);
    const code = q.get('code');
    const state = q.get('state');
    if (!code || !state) return;
    const storedRaw = sessionStorage.getItem('cp_connect');
    if (!storedRaw) return;
    let stored;
    try { stored = JSON.parse(storedRaw); } catch { return; }
    sessionStorage.removeItem('cp_connect');
    // CSRF: state חייב להתאים, ו-businessId חייב להיות של האתר הנוכחי.
    if (!stored || stored.state !== state || stored.businessId !== businessId) return;

    const redirectUri = window.location.origin + window.location.pathname;
    const exchangeUrl = `${PLATFORM_URL}/api/guest-auth/connect/exchange`;
    const res = await fetch(exchangeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, codeVerifier: stored.verifier, businessId, redirectUri }),
    });
    if (!res.ok) {
      // 🔬 דיאגנוסטיקה (30/12): החלפת ה-code נכשלה — שגיאה אמיתית ⇒ console.error.
      console.error(`[bidex-widget] connect exchange failed: ${res.status} ${exchangeUrl}`);
      history.replaceState({}, '', redirectUri);
      return;
    }
    const data = await res.json();
    if (data.accessToken) {
      accessToken = data.accessToken;
      localStorage.setItem(accessTokenKey(), accessToken);
      guestAuthed = true;
      debugLog('[bidex-widget] connect: accessToken saved');
    } else {
      // 🔬 החלפה הצליחה אבל בלי טוקן בתשובה — אות אמיתי לבעיה.
      console.error('[bidex-widget] connect exchange ok but no accessToken in response');
    }
    history.replaceState({}, '', redirectUri);
    // מיזוג השיחה המקומית (guestToken) עם הזהות המזוהה ✓
    if (guestAuthed && accessToken && guestToken) await claimCurrentConversation();
  }

  async function init() {
    const scriptTag = document.querySelector('script[data-token]');
    const widgetToken = scriptTag?.dataset.token;
    if (!widgetToken) { console.warn('[bidex-widget] init aborted: no data-token'); return; }

    // data-page — טוען רק בעמוד המבוקש (היה ב-loader, עבר לקובץ-המלא).
    const page = scriptTag.dataset.page;
    if (page && window.location.pathname !== page) { console.warn('[bidex-widget] init aborted: data-page mismatch'); return; }

    const byTokenUrl = `${PLATFORM_URL}/api/sites/by-token/${widgetToken}`;
    const siteRes = await fetch(byTokenUrl);
    if (!siteRes.ok) {
      // 🔬 דיאגנוסטיקה (30/12): by-token הוא נקודת הכשל היחידה לפני רנדור #cp-toggle.
      // בלי זה, כשל = timeout "עיוור" על #cp-toggle (אין רמז למה). שגיאה אמיתית ⇒ console.error.
      console.error(`[bidex-widget] init aborted: by-token ${siteRes.status} ${byTokenUrl}`);
      return;
    }
    const business = await siteRes.json();
    // 🔒 debugLogs — דגל לוגים מהשרת (Railway env). prod=false · staging=true ⇒ לוגים רק בסטייג'ינג.
    setDebugEnabled(business.debugLogs);
    debugLog('[bidex-widget] init: by-token ok', { id: business.id, name: business.name, isActive: business.isActive, features: business.features });
    businessId = business.id;
    if (business.appUrl) appUrl = business.appUrl;
    if (business.bizAppUrl) bizAppUrl = business.bizAppUrl;
    siteDomain = business.domain || null;

    // תכונות פר-אתר, נשלטות מהשרת (features). null ⇒ ברירת מחדל היסטורית —
    // ולכן אתרים קיימים ממשיכים לעבוד בדיוק כמו קודם, בלי לגעת ב-HTML שלהם.
    const features = (business && business.features) || {};

    // מדידה (אנליטיקס) דולקת **כברירת מחדל** — גם כשהעסק חסום/מושבת ✓:
    // · כיבוי: data-no-analytics על התג, או features.analytics === false מהשרת.
    // · המדידה אינה תלויה בצ'אט ✗ — features.chat === false ⇒ המדידה עדיין עובדת ✓.
    const analyticsOn =
      features.analytics !== false &&
      !scriptTag.hasAttribute('data-no-analytics');
    if (analyticsOn) loadAnalytics(scriptTag, business.analyticsEndpoint);

    // עסק מושבת/חסום (isActive=false) ⇒ השירות מושהה: לא בונים ווידג'ט ולא פותחים שיחה.
    // השרת חוסם גם בצד שלו (POST /api/conversations ⇒ 403) — זו רק חסכון של מסך מיותר למבקר.
    if (business.isActive === false) { console.warn('[bidex-widget] init aborted: business.isActive=false'); return; }

    // features.chat === false ⇒ האתר הזה בלי צ'אט: לא בונים ווידג'ט ולא מתחברים ל-socket.
    // data-chat="off" ⇒ מדידה בלבד, בלי כפתור/חלון צ'אט.
    if (features.chat === false || scriptTag.dataset.chat === 'off') { console.warn('[bidex-widget] init aborted: chat off'); return; }

    // טען את ה-guestToken הספציפי ל-business הזה (לא גלובלי!)
    guestToken = readGuestToken();
    widgetIsNewConversation = !guestToken;
    // הבחירה "בלי התחברות" שייכת **לשיחה הזו** — לא לתמיד.
    // בשיחה חדשה (אין guestToken) שואלים שוב: או התחברות, או בחירה מפורשת באנונימי.
    // הבחירה "בלי התחברות" היא **לסשן הגלישה הזה** — לא לתמיד.
    // ביקור חדש ⇒ שואלים שוב (התחברות או בחירה מפורשת באנונימי). בלי זה, מי שבחר
    // פעם אחת נשאר אנונימי לנצח בלי לבחור — "לא לשום כיוון".
    guestSkipped = sessionStorage.getItem(guestSkippedKey()) === '1';

    // קבע מצב התחברות (access token ב-localStorage, ואז silent refresh דרך cookie).
    await refreshAuthState();

    // נתיב 3: חזרה מההסכמה (?code&state) ⇒ החלפת code ב-accessToken.
    await handleConnectReturn();

    createWidget(business.name);
    debugLog('[bidex-widget] init: createWidget rendered (#cp-toggle)');
    await loadScript(`${PLATFORM_URL}/socket.io/socket.io.js`);

    // resolve conversation + guestToken BEFORE connecting socket
    // so the socket joins the correct guest:<guestToken> room immediately
    let existingMessages = null;
    if (guestToken) {
      if (guestAuthed && accessToken) {
        // מחובר + יש שיחה מקומית → מיזוג (merge on claim) → החלף לשיחה המזוהה
        await claimCurrentConversation();
      } else {
        const convRes = await fetch(`${PLATFORM_URL}/api/conversations/by-token/${guestToken}`);
        if (convRes.ok) {
          const conv = await convRes.json();
          conversationId = conv.id;
          existingMessages = conv.messages;
          businessLastReadAt = conv.businessLastReadAt || null;
        } else {
          clearGuestTokenStorage();
          guestToken = null;
        }
      }
    }

        if (!guestToken && business.hasBot) {
      // יצירת שיחה רק אם לעסק יש הודעת פתיחה (bot flow). אחרת — השיחה נוצרת lazy
      // כשהמבקר שולח הודעה ראשונה (sendMessage → ensureConversation). מונע שיחות ריקות ✗.
      await ensureConversation();
    }

    // ⭐ (10/12) — מחברים את הסוקט רק כשיש שיחה (guestToken). אם אין הודעת פתיחה — הסוקט
    // יתחבר ב-lazy בהודעה הראשונה (sendMessage → ensureConversation + connectSocket).
    if (guestToken) connectSocket();

    // ⭐ (10/12) — ה-fetch-retry הוסר: הודעות הפתיחה מגיעות עכשיו דרך 'conversation:replay'
    // (דחיפת היסטוריה בהצטרפות הסוקט) + ה-emit בזמן-אמת אחרי ההצטרפות. אין חלון קבוע ⇒ אין פספוס.

    if (existingMessages) existingMessages.forEach(appendMessage);
    markVisitorRead();

    // poll איטי — מזהה ניתוק גלובלי בזמן-אמת (בלי רענון)
    setInterval(() => {
      if (accessToken) validateAccessToken();
    }, 60000);
  }

  // 🔬 דיאגנוסטיקה: כל exception ב-init (למשל fetch שנזרק על כשל-רשת) — ייראה בקונסול
  // במקום rejection שקט שהיה משאיר את #cp-toggle "חסר" בלי רמז.
  init().catch((e) => console.error('[bidex-widget] init exception', e && e.message ? e.message : String(e)));
})();


/* ===== measurement (first-party) ===== */
/* ============================================================
   analytics.js — מימוש המדידה (first-party).
   נטען ע"י analytics@1.0.0.js מ-scriptable.dev. שולח אירועים
   ל-<endpoint>/api/event עם header x-widget-token. מזהה ביקור
   ב-sessionStorage (נמחק עם סגירת הלשונית). אין עוגיות, אין צד-שלישי.

   ⚠️ שירות האנליטיקס מגיש את הקובץ הזה מ-server/public (fixable).
   ============================================================ */
window.__bidexStartAnalytics = function (token, endpoint) {
  'use strict';


  var TOKEN = token || '';
  var ENDPOINT = (endpoint || '').replace(/\/+$/, '');
  if (!TOKEN || !ENDPOINT) return;
  var URL_EVENT = ENDPOINT + '/api/event';

  var SESSION_KEY = 'fl_sid';
  // הווידג'ט של Bidex שומר כאן access token של אורח. אם המבקר מחובר —
  // האירועים משויכים לחשבון. אין token = מדידה אנונימית כרגיל.
  var IDENTITY_KEY = 'cp_session';
  var ATTR_KEY = 'fl_attr';
  // מזהה אנונימי יציב (localStorage) — אותו מבקר בין ביקורים, גם בלי login.
  var ANON_KEY = 'fl_anon';
  var FLUSH_MS = 4000;
  var MAX_QUEUE = 20;

  var queue = [];
  var timer = null;
  var sessionId = null;
  var anonId = null;
  var attribution = {};
  var firedScroll = {};

  function uid() {
    if (window.crypto && window.crypto.randomUUID) return window.crypto.randomUUID();
    return 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  // מזהה אנונימי יציב — נשמר בין ביקורים (best-effort, בלי עוגייה של צד-שלישי).
  function ensureAnon() {
    try {
      var id = localStorage.getItem(ANON_KEY) || '';
      if (id) return id;
      id = uid();
      localStorage.setItem(ANON_KEY, id);
      return id;
    } catch (e) {
      return '';
    }
  }

  function readSession() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.id) return parsed.id;
      }
    } catch (e) {}
    var id = uid();
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify({ id: id })); } catch (e) {}
    return id;
  }

  function readIdentity() {
    try { return localStorage.getItem(IDENTITY_KEY) || ''; } catch (e) { return ''; }
  }

  function captureAttribution() {
    var stored = null;
    try {
      var raw = sessionStorage.getItem(ATTR_KEY);
      if (raw) stored = JSON.parse(raw);
    } catch (e) {}
    if (stored && stored.source) return stored;
    var p = new URLSearchParams(window.location.search);
    var fresh = {
      source: p.get('utm_source') || '',
      medium: p.get('utm_medium') || '',
      referrer: document.referrer || '',
      landing: window.location.pathname,
    };
    try { sessionStorage.setItem(ATTR_KEY, JSON.stringify(fresh)); } catch (e) {}
    return fresh;
  }

  function device() {
    var w = window.innerWidth;
    return w < 768 ? 'mobile' : w < 1200 ? 'tablet' : 'desktop';
  }

  function flush(useBeacon) {
    if (!queue.length) return;
    var body = JSON.stringify(queue.splice(0, queue.length));

    if (useBeacon && navigator.sendBeacon) {
      try {
        var blob = new Blob([body], { type: 'application/json' });
        if (navigator.sendBeacon(URL_EVENT + '?token=' + encodeURIComponent(TOKEN), blob)) return;
      } catch (e) {}
    }
    try {
      fetch(URL_EVENT, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-widget-token': TOKEN },
        body: body,
        // אין צורך בעוגיות — הזהות היא ה-token. בלי זה הדפדפן דורש
        // Access-Control-Allow-Credentials, ובקשה חוצת-דומיין נחסמת.
        credentials: 'omit',
        keepalive: true,
      }).catch(function () {});
    } catch (e) {}
  }

  function schedule() {
    if (queue.length >= MAX_QUEUE) { flush(false); return; }
    if (timer) return;
    timer = setTimeout(function () { timer = null; flush(false); }, FLUSH_MS);
  }

  function track(name, props) {
    if (!name) return;
    queue.push({
      name: name,
      sessionId: sessionId,
      anonId: anonId,
      page: window.location.pathname,
      ts: Date.now(),
      referrer: attribution.referrer || '',
      utmSource: attribution.source || '',
      utmMedium: attribution.medium || '',
      device: device(),
      identity: readIdentity(),
      props: props || {},
    });
    schedule();
  }

  // חוזה לרכיבים אחרים ב-scriptable.dev (whatsapp/navigate/share קוראים לזה).
  window.__sAnalytics = { track: track };

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    if (max <= 0) return;
    var progress = h.scrollTop / max;
    [25, 50, 75, 100].forEach(function (step) {
      if (progress * 100 >= step && !firedScroll[step]) {
        firedScroll[step] = true;
        track('scroll', { depth: step });
      }
    });
  }

  function bindClicks() {
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('a,button') : null;
      if (!el) return;
      var href = el.getAttribute('href') || '';
      var label = (el.getAttribute('data-track-label') || el.textContent || '').trim().slice(0, 80);
      var explicit = el.getAttribute('data-track');
      if (explicit) track(explicit, { label: label });
      else if (href.indexOf('wa.me') > -1 || href.indexOf('api.whatsapp.com') > -1) track('whatsapp_click', { label: label });
      else if (href.indexOf('tel:') === 0) track('phone_click', { label: label });
      else if (href.charAt(0) === '/' || href.charAt(0) === '#') track('nav_click', { label: label });
      else track('cta_click', { label: label, href: href.slice(0, 200) });
    }, true);
  }

  function bindForms() {
    document.addEventListener('focusin', function (e) {
      var form = e.target && e.target.form;
      if (form && form.dataset && !form.dataset.flStarted) {
        form.dataset.flStarted = '1';
        track('form_start', { form: form.id || 'form' });
      }
    }, true);
  }

  function onPageView() {
    firedScroll = {};
    track('pageview', { title: document.title });
  }

  function init() {
    sessionId = readSession();
    anonId = ensureAnon();
    attribution = captureAttribution();
    onPageView();
    bindClicks();
    bindForms();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', function () { flush(true); });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') flush(true);
    });
    document.addEventListener('astro:page-load', onPageView);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
};