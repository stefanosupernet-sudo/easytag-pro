/**
 * Messaggio dalla pagina contatti. Stesso invio del preventivo, via Resend.
 * POST form: nome, email, messaggio, lang
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY!);
const FROM = process.env.FROM_EMAIL || 'consegne@easytag.pro';
const TO = 'info@easytag.pro';

function field(body: Record<string, unknown>, key: string, max = 500): string {
  const raw = body[key];
  const value = typeof raw === 'string' ? raw.trim() : '';
  return value.slice(0, max);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).send('Metodo non consentito');
  }

  const body = (req.body || {}) as Record<string, unknown>;
  const nome = field(body, 'nome', 120).replace(/[\r\n]+/g, ' ');
  const email = field(body, 'email', 120).replace(/[\r\n]+/g, ' ');
  const messaggio = field(body, 'messaggio', 4000);
  const lang = field(body, 'lang', 2);
  if (!nome || !messaggio || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).send('Compila nome, email e messaggio.');
  }

  await resend.emails.send({
    from: FROM,
    to: TO,
    replyTo: email,
    subject: `Contatto sito – ${nome}`,
    text: [`Nome: ${nome}`, `Email: ${email}`, '', messaggio].join('\n'),
  });

  const back = lang === 'en' ? '/en/contact?inviato=1' : '/contatti?inviato=1';
  res.writeHead(303, { Location: back });
  res.end();
}
