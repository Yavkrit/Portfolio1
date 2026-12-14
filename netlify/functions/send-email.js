import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const TO_EMAIL = 'yvashishtha04@gmail.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The sister site (yavkrit.in, hosted on Vercel) posts its contact form here.
const ALLOWED_ORIGINS = new Set([
  'https://yavkrit.in',
  'https://www.yavkrit.in',
  'https://yavkritportfolio.site',
  'https://www.yavkritportfolio.site',
]);

const corsHeaders = (origin) => (ALLOWED_ORIGINS.has(origin)
  ? {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin',
    }
  : {});

export const handler = async (event) => {
  const origin = event.headers?.origin || event.headers?.Origin || '';
  const cors = corsHeaders(origin);
  const reply = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', ...cors }, body: JSON.stringify(body) });

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: cors, body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return reply(405, { error: 'Method Not Allowed' });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return reply(400, { error: 'Invalid JSON' });
  }

  const firstName = String(payload.firstName || '').trim();
  const lastName = String(payload.lastName || '').trim();
  const email = String(payload.email || '').trim();
  const message = String(payload.message || '').trim().slice(0, 5000);
  const source = String(payload.source || 'yavkritportfolio.site').replace(/[^\w.-]/g, '').slice(0, 40);

  if (!firstName || !email || !message) {
    return reply(400, { error: 'Missing required fields' });
  }

  if (!EMAIL_RE.test(email)) {
    return reply(400, { error: 'Invalid email address' });
  }

  const safeSubjectName = `${firstName} ${lastName}`.replace(/[\r\n]+/g, ' ').trim();

  try {
    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: TO_EMAIL,
      replyTo: email,
      subject: `Portfolio Contact from ${safeSubjectName} (${source})`,
      text: `From: ${safeSubjectName} <${email}>\n\n${message}`,
    });

    if (error) {
      console.error('Resend error:', error);
      return reply(502, { error: 'Failed to send email' });
    }

    return reply(200, { ok: true });
  } catch (error) {
    console.error('Resend error:', error);
    return reply(502, { error: 'Failed to send email' });
  }
};
