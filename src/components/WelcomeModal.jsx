import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, ChevronDown, Eye, EyeOff, LockKeyhole, Mail, Star, Trophy, UserRound, X } from 'lucide-react';
import ImanAILogo from './_shared/ImanAILogo';
import './WelcomeModal.css';

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#4285f4" d="M44 24.5c0-1.5-.1-2.9-.4-4.3H24v8.2h11.2a9.6 9.6 0 0 1-4.2 6.3v5.2h6.8C41.8 36.3 44 30.9 44 24.5Z" />
      <path fill="#34a853" d="M24 45c5.6 0 10.3-1.9 13.8-5.1L31 34.7c-1.9 1.3-4.3 2-7 2-5.4 0-10-3.7-11.7-8.6h-7v5.4A20.8 20.8 0 0 0 24 45Z" />
      <path fill="#fbbc05" d="M12.3 28.1a12.5 12.5 0 0 1 0-8.2v-5.4h-7a21 21 0 0 0 0 19l7-5.4Z" />
      <path fill="#ea4335" d="M24 11.3c3.1 0 5.9 1.1 8.1 3.2l6.1-6.1A20.3 20.3 0 0 0 24 3 20.8 20.8 0 0 0 5.3 14.5l7 5.4c1.7-4.9 6.3-8.6 11.7-8.6Z" />
    </svg>
  );
}

function FacebookMark() {
  return (
    <svg viewBox="0 0 320 512" aria-hidden="true">
      <path fill="#0866ff" d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06H297V6.26S260.43 0 225.36 0C152.77 0 105.3 44.38 105.3 124.72v70.62H24.6V288h80.7v224h99.2V288z" />
    </svg>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 448 512" aria-hidden="true">
      <path fill="currentColor" d="M318.7 268.6c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-85-44.6-35.8-2.8-74.9 20.8-89.2 20.8-15.1 0-49.7-19.8-76.7-19.8C62 141.1 0 187.4 0 281.1c0 27.7 5.1 56.3 15.3 85.8 13.6 38.6 62.7 133.2 113.8 131.7 25.2-.6 43-17.9 76.1-17.9 32.1 0 48.6 17.9 76.7 17.9 51.6-.7 96-86.7 109-125.4-69.2-32.6-72.2-101.6-72.2-104.6zm-56-164.7c27.5-32.6 25-62.3 24.2-72.9-24.3 1.4-52.4 16.6-68.4 35.1-17.7 19.8-28.1 44.3-25.9 71.9 26.3 2 50.3-11.5 70.1-34.1z" />
    </svg>
  );
}

function LanguageFlag({ malay }) {
  return malay ? (
    <svg className="wl-flag" data-country="my" viewBox="0 0 36 36" aria-hidden="true">
      <title>Malaysia</title>
      <defs><clipPath id="wl-flag-circle"><circle cx="18" cy="18" r="18" /></clipPath></defs>
      <g clipPath="url(#wl-flag-circle)">
        <path fill="#fff" d="M0 0h36v36H0z" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} fill="#ef3340" d={`M0 ${i * 5.14}h36v2.57H0z`} />)}
        <path fill="#07358a" d="M0 0h21v19H0z" />
        <path fill="#ffda21" d="M12 3.5a7 7 0 1 0 0 13 6 6 0 1 1 0-13Z" />
        <path fill="#ffda21" d="m16 5 .8 2.1 2.2.1-1.7 1.4.6 2.1-1.9-1.2-1.9 1.2.6-2.1L13 7.2l2.2-.1Z" />
      </g>
    </svg>
  ) : (
    <svg className="wl-flag" data-country="us" viewBox="0 0 36 36" aria-hidden="true">
      <title>United States</title>
      <defs><clipPath id="wl-flag-circle"><circle cx="18" cy="18" r="18" /></clipPath></defs>
      <g clipPath="url(#wl-flag-circle)">
        <path fill="#fff" d="M0 0h36v36H0z" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} fill="#c83b45" d={`M0 ${i * 5.14}h36v2.57H0z`} />)}
        <path fill="#24477c" d="M0 0h19v19H0z" />
        {Array.from({ length: 4 }, (_, row) => Array.from({ length: 4 }, (_, col) => (
          <circle key={`${row}-${col}`} cx={3 + col * 4.2} cy={3 + row * 4.2} r=".72" fill="#fff" />
        )))}
      </g>
    </svg>
  );
}

export default function WelcomeModal({ onSave, language = 'bm', onLanguageChange }) {
  const [guest, setGuest] = useState(false);
  const [name, setName] = useState('');
  const [formMode, setFormMode] = useState('login');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [remember, setRemember] = useState(true);
  const [notice, setNotice] = useState('');
  const rootRef = useRef(null);
  const guestInputRef = useRef(null);
  const guestDialogRef = useRef(null);
  const guestButtonRef = useRef(null);
  const bm = language === 'bm';
  const t = (ms, en) => bm ? ms : en;

  useEffect(() => {
    const app = document.getElementById('root');
    const wasInert = app?.inert;
    if (app) app.inert = true;
    rootRef.current?.focus({ preventScroll: true });
    return () => { if (app) app.inert = wasInert; };
  }, []);

  useEffect(() => {
    const dialog = guestDialogRef.current;
    if (guest) {
      if (!dialog.open) dialog.showModal();
      guestInputRef.current?.focus({ preventScroll: true });
    } else if (dialog.open) {
      dialog.close();
      guestButtonRef.current?.focus({ preventScroll: true });
    }
  }, [guest]);

  const trapFocus = event => {
    if (event.key !== 'Tab') return;
    const scope = guest ? guestDialogRef.current : rootRef.current;
    const controls = [...scope.querySelectorAll('button, input, select')].filter(el => !el.disabled && el.getClientRects().length);
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === scope)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  const showUnavailable = () => setNotice(t(
    'Pilihan log masuk ini belum tersedia.',
    'This sign-in option is not available yet.',
  ));

  const assetBase = `${import.meta.env.BASE_URL}images/welcome/`;

  return createPortal(
    <div className="wl-page" role="dialog" aria-modal="true" aria-labelledby="wl-auth-title" ref={rootRef} tabIndex={-1} onKeyDown={trapFocus}>
      <header className="wl-header">
        <div className="wl-brand"><ImanAILogo language={language} /></div>
        <label className="wl-language">
          <LanguageFlag malay={bm} />
          <select aria-label={t('Bahasa', 'Language')} value={language} onChange={event => onLanguageChange?.(event.target.value)}>
            <option value="bm">BM</option>
            <option value="eng">EN</option>
          </select>
          <ChevronDown aria-hidden="true" />
        </label>
      </header>

      <main className="wl-main">
        <section className="wl-story" aria-labelledby="wl-title">
          <div className="wl-story-copy">
            <p className="wl-eyebrow">{t('AKADEMI PEMBELAJARAN KANAK-KANAK', 'CHILDREN’S LEARNING ACADEMY')}</p>
            <h2 id="wl-title">{t('Mari mula belajar', 'Let’s start learning')}</h2>
            <p className="wl-lead">{t('Satu pengembaraan kecil setiap hari untuk membina keyakinan.', 'One small learning adventure each day to build confidence.')}</p>
            <div className="wl-benefits" aria-label={t('Faedah ImanAI', 'ImanAI benefits')}>
              <span><i className="wl-benefit--mint"><Star /></i><b>{t('Aktiviti seronok', 'Fun activities')}</b></span>
              <span><i className="wl-benefit--gold"><Trophy /></i><b>{t('Kemajuan tersimpan', 'Progress saved')}</b></span>
            </div>
          </div>
          <div className="wl-art" aria-hidden="true">
            <picture>
              <source media="(max-width: 1200px)" srcSet={`${assetBase}graduate-mobile.png`} />
              <img src={`${assetBase}graduate-desktop.png`} alt="" width="1168" height="1376" fetchPriority="high" />
            </picture>
          </div>
        </section>

        <section className="wl-card" aria-label={t('Buka akaun atau log masuk', 'Create an account or sign in')}>
          <div className="wl-auth-stack">
            <div className="wl-card-heading">
              <h1 id="wl-auth-title">{formMode === 'login' ? t('Selamat datang ke ImanAI', 'Welcome to ImanAI') : t('Cipta akaun', 'Create your account')}</h1>
            </div>

            <div className="wl-mode-tabs" role="tablist" aria-label={t('Jenis akaun', 'Account type')}>
              <button type="button" role="tab" id="wl-login-tab" aria-selected={formMode === 'login'} aria-controls="wl-auth-panel" onClick={() => { setFormMode('login'); setNotice(''); }}>
                {t('Log masuk', 'Log in')}
              </button>
              <button type="button" role="tab" id="wl-signup-tab" aria-selected={formMode === 'signup'} aria-controls="wl-auth-panel" onClick={() => { setFormMode('signup'); setNotice(''); }}>
                {t('Daftar', 'Sign up')}
              </button>
            </div>

            {notice && (
              <div className="wl-notice" role="status">
                <span>{notice}</span>
                <button type="button" aria-label={t('Tutup mesej', 'Dismiss message')} onClick={() => setNotice('')}><X /></button>
              </div>
            )}

            <form id="wl-auth-panel" className="wl-form" role="tabpanel" aria-labelledby={formMode === 'login' ? 'wl-login-tab' : 'wl-signup-tab'} onSubmit={event => { event.preventDefault(); showUnavailable(); }}>
              {formMode === 'signup' && (
                <label className="wl-field">
                  <UserRound aria-hidden="true" />
                  <input name="username" aria-label={t('Nama pengguna', 'Username')} placeholder={t('Nama pengguna', 'Username')} autoComplete="username" required onChange={() => setNotice('')} />
                </label>
              )}
              {formMode === 'signup' && (
                <label className="wl-field">
                  <Mail aria-hidden="true" />
                  <input name="email" type="email" aria-label={t('Emel', 'Email')} placeholder={t('Alamat emel', 'Email address')} autoComplete="email" required onChange={() => setNotice('')} />
                </label>
              )}
              {formMode === 'login' && (
                <label className="wl-field">
                  <UserRound aria-hidden="true" />
                  <input name="identity" aria-label={t('Nama pengguna atau emel', 'Username or email')} placeholder={t('Nama pengguna atau emel', 'Username or email')} autoComplete="username" required onChange={() => setNotice('')} />
                </label>
              )}
              <label className="wl-field">
                <LockKeyhole aria-hidden="true" />
                <input name="password" type={passwordVisible ? 'text' : 'password'} aria-label={t('Kata laluan', 'Password')} placeholder={t('Kata laluan', 'Password')} autoComplete={formMode === 'login' ? 'current-password' : 'new-password'} minLength={8} required onChange={() => setNotice('')} />
                <button type="button" className="wl-eye" aria-label={passwordVisible ? t('Sembunyikan kata laluan', 'Hide password') : t('Tunjukkan kata laluan', 'Show password')} onClick={() => setPasswordVisible(value => !value)}>
                  {passwordVisible ? <EyeOff /> : <Eye />}
                </button>
              </label>

              {formMode === 'login' && (
                <div className="wl-form-options">
                  <label className="wl-remember">
                    <input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} />
                    <span aria-hidden="true"><Check /></span>
                    {t('Ingat saya', 'Remember me')}
                  </label>
                  <button type="button" className="wl-link" onClick={showUnavailable}>{t('Lupa kata laluan?', 'Forgot password?')}</button>
                </div>
              )}

              <button type="submit" className="wl-primary">
                {formMode === 'login' ? t('Log masuk', 'Log in') : t('Cipta akaun', 'Create account')}
                <ArrowRight aria-hidden="true" />
              </button>
            </form>
          </div>

          <div className="wl-social-stack">
            <div className="wl-divider"><span>{t('atau teruskan dengan', 'or continue with')}</span></div>
            <div className="wl-socials" aria-label={t('Log masuk sosial', 'Social sign in')}>
              <button type="button" className="wl-social wl-google" aria-label="Google" onClick={showUnavailable}><GoogleMark /><span className="wl-social-label">Google</span></button>
              <button type="button" className="wl-social wl-facebook" aria-label="Facebook" onClick={showUnavailable}><FacebookMark /><span className="wl-social-label">Facebook</span></button>
              <button type="button" className="wl-social wl-apple" aria-label="Apple" onClick={showUnavailable}><AppleMark /><span className="wl-social-label">Apple</span></button>
            </div>

            <div className="wl-guest-row">
              <span>{t('Atau cuba dahulu', 'Or try it first')}</span>
              <button type="button" className="wl-guest" ref={guestButtonRef} aria-haspopup="dialog" aria-expanded={guest} aria-controls="wl-guest-dialog" onClick={() => setGuest(true)}>
                <UserRound aria-hidden="true" />
                <span>{t('Teruskan sebagai Tetamu', 'Continue as Guest')}</span>
                <ArrowRight aria-hidden="true" />
              </button>
            </div>
          </div>
          <footer className="wl-legal">
            <p>
              {t('Dengan meneruskan, anda bersetuju dengan', 'By continuing, you agree to ImanAI’s')}
              {' '}
              <a href="#terms" onClick={event => { event.preventDefault(); showUnavailable(); }}>{t('Terma', 'Terms')}</a>
              {' '}{t('dan', 'and')}{' '}
              <a href="#privacy" onClick={event => { event.preventDefault(); showUnavailable(); }}>{t('Dasar Privasi', 'Privacy Policy')}</a>{language === 'bm' ? ' ImanAI.' : '.'}
            </p>
          </footer>
        </section>
      </main>

      <dialog id="wl-guest-dialog" className="wl-guest-dialog" ref={guestDialogRef} aria-labelledby="wl-guest-title" aria-describedby="wl-guest-description" onCancel={() => setGuest(false)} onClose={() => setGuest(false)} onClick={event => {
        if (event.target !== event.currentTarget) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) setGuest(false);
      }}>
        <button type="button" className="wl-guest-close" aria-label={t('Tutup', 'Close')} onClick={() => setGuest(false)}><X aria-hidden="true" /></button>
        <h2 id="wl-guest-title">{t('Teruskan sebagai Tetamu', 'Continue as Guest')}</h2>
        <p id="wl-guest-description">{t('Kemajuan tetamu disimpan pada peranti ini.', 'Guest progress is saved on this device.')}</p>
        <form id="wl-guest-form" className="wl-guest-form" onSubmit={event => { event.preventDefault(); if (name.trim()) onSave(name.trim()); }}>
          <label htmlFor="wl-guest-name">{t('Siapa nama anda?', 'What is your name?')}</label>
          <input id="wl-guest-name" ref={guestInputRef} value={name} onChange={event => setName(event.target.value)} placeholder={t('Nama anda', 'Your name')} maxLength={24} autoComplete="nickname" required />
          <button type="submit" className="wl-primary" disabled={!name.trim()}>{t('Mula belajar', 'Start learning')}<ArrowRight aria-hidden="true" /></button>
        </form>
      </dialog>
    </div>,
    document.body,
  );
}
