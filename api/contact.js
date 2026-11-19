import { validateContact } from '../shared/contact.js';

function json(body, status = 200) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
}

function deliveryConfig() {
  const { RESEND_API_KEY: key, CONTACT_FROM: from, CONTACT_TO: to } = process.env;
  return key && from && to ? { key, from, to } : null;
}

export function GET() {
  return json({ available: Boolean(deliveryConfig()) });
}

export async function POST(request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return json({ error: 'This request did not come from the portfolio.' }, 403);
  }

  const mediaType = request.headers.get('content-type')?.split(';')[0].trim();
  if (mediaType !== 'application/json') return json({ error: 'Use a JSON request.' }, 415);

  let body;
  try {
    const text = await request.text();
    if (text.length > 8000) return json({ error: 'The message is too long.' }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: 'Could not read the message.' }, 400);
  }

  if (body?.website) return json({ error: 'Could not accept the message.' }, 400);
  const { fields, errors } = validateContact(body);
  if (Object.keys(errors).length) return json({ errors }, 422);

  const config = deliveryConfig();
  if (!config) return json({ error: 'Form delivery is unavailable. Please email me directly.' }, 503);

  const { name, email, message } = fields;
  const headers = {
    Authorization: `Bearer ${config.key}`,
    'Content-Type': 'application/json',
  };
  const requestId = request.headers.get('Idempotency-Key');
  if (requestId && /^[0-9a-f-]{36}$/i.test(requestId)) {
    headers['Idempotency-Key'] = `portfolio-contact/${requestId}`;
  }

  try {
    const delivery = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers,
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: email,
        subject: 'New message from saisamay.me',
        text: `From: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (delivery.ok && (await delivery.json()).id) return json({ sent: true });
    console.error('Portfolio mail provider rejected the message', delivery.status);
  } catch (error) {
    console.error('Portfolio mail provider request failed', error.name);
  }
  return json({ error: 'The message could not be sent. Please try again or email me directly.' }, 502);
}
