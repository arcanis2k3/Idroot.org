// Language switcher
function initLangSwitcher() {
  const btn = document.getElementById("langBtn");
  const dropdown = document.getElementById("langDropdown");
  if (!btn || !dropdown) return;

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    btn.classList.toggle("open");
    dropdown.classList.toggle("open");
  });

  document.addEventListener("click", () => {
    btn.classList.remove("open");
    dropdown.classList.remove("open");
  });

  // Dynamically update dropdown links to preserve current page filename
  const currentPage = getCurrentPage();
  if (!dropdown.querySelector('a[href="/fr/index.html"]')) {
    const frLink = document.createElement("a");
    frLink.href = "/fr/index.html";
    frLink.textContent = "🇫🇷 Français";
    dropdown.appendChild(frLink);
  }

  const links = dropdown.querySelectorAll('a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('/') && href.includes('/index.html')) {
        // Only update if it's a relative path to index.html
        const lang = href.split('/')[1];
        link.setAttribute('href', `/${lang}/${currentPage}`);
    }
  });
}

// Get current page filename to build lang switcher links
function getCurrentPage() {
  const parts = window.location.pathname.split("/");
  return parts[parts.length - 1] || "index.html";
}


document.addEventListener("DOMContentLoaded", () => {
  initLangSwitcher();
});

// API Configuration
const API_BASE_URL = 'https://api2.bapu.app';

// Feedback form handler
async function handleFeedbackSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById('form-status');
  const btn = form.querySelector('button[type="submit"]');
  const originalBtnText = btn.textContent;

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  // Keep the shared endpoint while preserving the purpose and origin of each page.
  data.form_type = form.dataset.formType || data.form_type || 'feedback';
  data.source_page = window.location.pathname;

  // Disable form
  btn.disabled = true;
  btn.textContent = btn.dataset.loadingText || 'Sending...';
  status.style.display = 'none';
  status.className = '';

  try {
    const response = await fetch(`${API_BASE_URL}/feedback`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      form.style.display = 'none';
      status.textContent = btn.dataset.successText || 'Thank you! Your feedback has been received.';
      status.className = 'highlight-box';
      status.style.display = 'block';
    } else {
      throw new Error('Failed to send feedback');
    }
  } catch (error) {
    console.error('Error:', error);
    status.textContent = btn.dataset.errorText || 'Service currently unavailable. Please try again later.';
    status.className = 'warning-box';
    status.style.display = 'block';
    btn.disabled = false;
    btn.textContent = originalBtnText;
  }
}

// Handle automatic language redirection for feedback
function handleFeedbackRedirect() {
  if (window.location.pathname === '/feedback' || window.location.pathname === '/feedback.html') {
    const supported = ["en", "de", "fr", "es", "pt", "ja"];
    const lang = (navigator.language || navigator.userLanguage || "en")
      .slice(0, 2)
      .toLowerCase();
    const target = supported.indexOf(lang) !== -1 ? lang : "en";
    window.location.replace("/" + target + "/feedback.html");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  handleFeedbackRedirect();
});



// Subscription form handler
async function handleSubscribe(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById('subscribe-status');
  const btn = form.querySelector('button[type="submit"]');
  const originalBtnText = btn.textContent;

  const email = form.querySelector('input[name="email"]').value;
  const lang = document.documentElement.lang || 'en';

  // Disable form
  btn.disabled = true;
  btn.textContent = '...';
  status.style.display = 'none';
  status.className = '';

  try {
    const response = await fetch('https://api3.bapu.app/api/subscribe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        lang,
        source: 'idroot'
      }),
    });

    const result = await response.json();

    if (response.ok && result.success) {
      form.style.display = 'none';
      status.textContent = btn.dataset.successText || '✓ Check your inbox to confirm!';
      status.className = 'highlight-box';
      status.style.display = 'block';
      status.style.color = '#00B877';
    } else {
      throw new Error(result.message || 'Something went wrong. Try again.');
    }
  } catch (error) {
    console.error('Error:', error);
    status.textContent = (error.name === "TypeError") ? (btn.dataset.errorText || "Service unavailable. Please try again later.") : (error.message || "Something went wrong.");
    status.className = 'warning-box';
    status.style.display = 'block';
    status.style.color = 'red';
    btn.disabled = false;
    btn.textContent = originalBtnText;
  }
}


// Informational cookie notice (necessary cookies only; no consent preferences).
function initCookieNotice() {
  const key = "idroot_cookie_notice_v1";
  try {
    if (window.localStorage.getItem(key) === "acknowledged") return;
  } catch (_) {
    // If storage is unavailable, show the notice for this page view.
  }

  const lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
  const copy = {
    fr: ["Votre vie privée compte", "Nous utilisons des cookies techniquement nécessaires pour sécuriser idroot.org et fournir les fonctions essentielles, notamment la connexion, l’authentification et les sessions de compte.", "Nous n’utilisons actuellement aucun cookie d’analyse, de publicité ou de marketing.", "Politique relative aux cookies", "J’ai compris"],
    en: ["Your privacy matters", "We use technically necessary cookies to keep idroot.org secure and make essential features work, including login, authentication and account sessions.", "We currently do not use analytics, advertising or marketing cookies.", "Cookie Policy", "Got it"],
    de: ["Deine Privatsphäre ist uns wichtig", "Wir verwenden technisch notwendige Cookies, um idroot.org sicher zu halten und grundlegende Funktionen wie Login, Authentifizierung und Kontositzungen bereitzustellen.", "Wir verwenden derzeit keine Analyse-, Werbe- oder Marketing-Cookies.", "Cookie-Richtlinie", "Verstanden"],
    es: ["Tu privacidad importa", "Utilizamos cookies técnicamente necesarias para mantener idroot.org seguro y ofrecer funciones esenciales como el inicio de sesión, la autenticación y las sesiones de cuenta.", "Actualmente no utilizamos cookies de análisis, publicidad ni marketing.", "Política de cookies", "Entendido"],
    pt: ["A sua privacidade importa", "Utilizamos cookies tecnicamente necessários para manter o idroot.org seguro e oferecer funções essenciais, incluindo login, autenticação e sessões da conta.", "Atualmente não utilizamos cookies de análise, publicidade ou marketing.", "Política de Cookies", "Entendi"],
    ja: ["プライバシーを大切にしています", "idroot.org の安全性を保ち、ログイン、認証、アカウントセッションなどの必須機能を提供するため、技術的に必要な Cookie を使用します。", "現在、分析、広告、マーケティング Cookie は使用していません。", "Cookie ポリシー", "確認しました"]
  };
  const t = copy[lang] || copy.en;
  const policyLang = ["en", "de", "fr", "es", "pt", "ja"].includes(lang) ? lang : "en";

  const style = document.createElement("style");
  style.textContent = `
    #idroot-cookie-notice{position:fixed;z-index:99999;left:20px;right:20px;bottom:20px;max-width:760px;margin:0 auto;padding:20px 22px;background:#101b2d;color:#f8fafc;border:1px solid rgba(255,255,255,.14);border-radius:14px;box-shadow:0 12px 40px rgba(0,0,0,.28);font:14px/1.55 'DM Sans',Arial,sans-serif}
    #idroot-cookie-notice .cookie-title{font-size:16px;font-weight:700;margin:0 0 6px}
    #idroot-cookie-notice p{margin:0 0 7px;color:#d7deea}
    #idroot-cookie-notice a{color:#9fc5ff;text-decoration:underline}
    #idroot-cookie-notice .cookie-actions{display:flex;justify-content:flex-end;margin-top:13px}
    #idroot-cookie-notice button{border:0;border-radius:8px;background:#fff;color:#101b2d;font-weight:700;padding:9px 18px;cursor:pointer}
    @media(max-width:600px){#idroot-cookie-notice{left:12px;right:12px;bottom:12px;padding:16px}#idroot-cookie-notice .cookie-actions{justify-content:stretch}#idroot-cookie-notice button{width:100%}}
  `;
  document.head.appendChild(style);

  const notice = document.createElement("aside");
  notice.id = "idroot-cookie-notice";
  notice.setAttribute("role", "status");
  notice.setAttribute("aria-label", t[0]);
  notice.innerHTML = `
    <div class="cookie-title"></div>
    <p class="cookie-description"></p>
    <p class="cookie-secondary"></p>
    <a class="cookie-policy-link" href="/${policyLang}/cookie-policy.html"></a>
    <div class="cookie-actions"><button type="button"></button></div>
  `;
  notice.querySelector(".cookie-title").textContent = t[0];
  notice.querySelector(".cookie-description").textContent = t[1];
  notice.querySelector(".cookie-secondary").textContent = t[2];
  notice.querySelector(".cookie-policy-link").textContent = t[3];
  const button = notice.querySelector("button");
  button.textContent = t[4];
  button.addEventListener("click", () => {
    try { window.localStorage.setItem(key, "acknowledged"); } catch (_) {}
    notice.remove();
    style.remove();
  });
  document.body.appendChild(notice);
}

document.addEventListener("DOMContentLoaded", initCookieNotice);
