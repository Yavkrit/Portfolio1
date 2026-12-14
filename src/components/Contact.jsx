import { useState } from 'react';
import { socialLinks, personalInfo } from '../data/portfolioData';
import { EMAIL } from '../lib/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState('');

  const copy = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => { setCopied('Copied'); setTimeout(() => setCopied(''), 1800); });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = {
      name: f.name.value.trim(), email: f.email.value.trim(),
      subject: f.subject.value.trim(), message: f.message.value.trim(),
    };
    const errs = {};
    if (!d.name) errs.name = 'Please enter your name.';
    else if (!EMAIL_RE.test(d.email)) errs.email = 'Please enter a valid email address.';
    else if (d.message.length < 10) errs.message = 'Please write a message of at least 10 characters.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ type: 'err', text: Object.values(errs)[0] });
      f[Object.keys(errs)[0]].focus();
      return;
    }
    if (f.company.value) { setStatus({ type: 'ok', text: 'Thanks — message received.' }); f.reset(); return; }
    const [firstName, ...rest] = d.name.split(/\s+/);
    setSending(true); setStatus({ type: '', text: '' });
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch('https://yavkritportfolio.site/.netlify/functions/send-email', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
        body: JSON.stringify({
          firstName, lastName: rest.join(' '), email: d.email, subject: d.subject,
          message: (d.subject ? `Subject: ${d.subject}\n\n` : '') + d.message, source: 'yavkrit.in',
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus({ type: 'ok', text: 'Thank you — your message is on its way. I’ll reply soon.' });
      f.reset();
    } catch {
      const href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.subject || `Hello from ${d.name}`)}&body=${encodeURIComponent(`${d.message}\n\n— ${d.name} (${d.email})`)}`;
      setStatus({ type: 'err', text: 'Couldn’t send from here right now.', href });
    } finally {
      clearTimeout(timer); setSending(false);
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <span className="sec-num mono">(05)</span>
          <h2 className="sec-title">Contact</h2>
        </header>
        <h3 className="contact-big" data-reveal>Let’s build something <span className="serif">precise.</span></h3>
        <div className="contact-grid">
          <div className="contact-side" data-reveal>
            <p className="muted">Research collaborations, embedded-systems roles, or a conversation about THz imaging — my inbox is open.</p>
            <div className="email-row">
              <a className="email-link" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button className="icon-btn" onClick={copy} aria-label="Copy email address">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>
              </button>
              <span className="copied mono" role="status">{copied}</span>
            </div>
            <ul className="socials">
              <li><a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
              <li><a href={socialLinks.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
              <li><a href={personalInfo.resumeUrl} target="_blank" rel="noopener noreferrer">Résumé (PDF) <span aria-hidden="true">↗</span></a></li>
            </ul>
          </div>
          <form className="form" onSubmit={onSubmit} noValidate data-reveal>
            <div className={`field${errors.name ? ' has-error' : ''}`}>
              <input id="f-name" name="name" type="text" autoComplete="name" placeholder=" " required />
              <label htmlFor="f-name">Your name</label>
            </div>
            <div className={`field${errors.email ? ' has-error' : ''}`}>
              <input id="f-email" name="email" type="email" autoComplete="email" placeholder=" " required />
              <label htmlFor="f-email">Email address</label>
            </div>
            <div className="field">
              <input id="f-subject" name="subject" type="text" placeholder=" " />
              <label htmlFor="f-subject">Subject <span className="dim">(optional)</span></label>
            </div>
            <div className={`field${errors.message ? ' has-error' : ''}`}>
              <textarea id="f-message" name="message" rows="5" placeholder=" " required />
              <label htmlFor="f-message">Message</label>
            </div>
            <input type="text" name="company" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn btn-accent btn-wide" disabled={sending}>
              <span>{sending ? 'Sending…' : 'Send message'}</span><span aria-hidden="true">→</span>
            </button>
            <p className={`form-msg ${status.type}`} role="status" aria-live="polite">
              {status.text}
              {status.href && <> <a href={status.href}>Open it in your email app</a> instead — your message is kept.</>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
