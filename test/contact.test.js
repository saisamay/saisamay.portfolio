import assert from 'node:assert/strict';
import test from 'node:test';
import { GET, POST } from '../api/contact.js';

const origin = 'https://www.saisamay.me';
const sample = { name: 'Sample Visitor', email: 'visitor@example.com', message: 'A sample portfolio enquiry.' };
const config = { RESEND_API_KEY: 'test-key', CONTACT_FROM: 'Portfolio <sender@example.com>', CONTACT_TO: 'owner@example.com' };

function request(value, headers = {}) {
  return new Request(`${origin}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: origin, ...headers },
    body: JSON.stringify(value),
  });
}

function configure(t, values) {
  const before = Object.fromEntries(Object.keys(config).map((key) => [key, process.env[key]]));
  for (const key of Object.keys(config)) {
    if (values?.[key]) process.env[key] = values[key];
    else delete process.env[key];
  }
  t.after(() => {
    for (const [key, value] of Object.entries(before)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
}

test('unconfigured contact reports no availability and never claims delivery', async (t) => {
  configure(t, null);
  assert.deepEqual(await GET().json(), { available: false });
  assert.equal((await POST(request(sample))).status, 503);
});

test('invalid, honeypot and cross-origin requests do not reach delivery', async (t) => {
  configure(t, config);
  const fetch = t.mock.method(globalThis, 'fetch', () => {});
  const invalid = await POST(request({ name: ' ', email: 'invalid', message: '' }));
  assert.equal(invalid.status, 422);
  assert.deepEqual(Object.keys((await invalid.json()).errors), ['name', 'email', 'message']);
  assert.equal((await POST(request({ ...sample, website: 'filled' }))).status, 400);
  assert.equal((await POST(request(sample, { Origin: 'https://example.org' }))).status, 403);
  assert.equal(fetch.mock.callCount(), 0);
});

test('delivery goes to the configured inbox and uses the visitor as reply-to', async (t) => {
  configure(t, config);
  assert.deepEqual(await GET().json(), { available: true });
  const fetch = t.mock.method(globalThis, 'fetch', async () => Response.json({ id: 'provider-id' }));
  const id = '8c4b0f10-efaf-42ed-8fd3-c4d2d6a448bd';
  const result = await POST(request({ ...sample, to: 'someone-else@example.org' }, { 'Idempotency-Key': id }));
  assert.deepEqual(await result.json(), { sent: true });
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, 'https://api.resend.com/emails');
  assert.equal(options.headers['Idempotency-Key'], `portfolio-contact/${id}`);
  const sent = JSON.parse(options.body);
  assert.deepEqual(sent.to, [config.CONTACT_TO]);
  assert.equal(sent.from, config.CONTACT_FROM);
  assert.equal(sent.reply_to, sample.email);
  assert.ok(sent.text.includes(sample.message));
});

test('provider rejection, missing receipt and timeout cannot trigger success', async (t) => {
  configure(t, config);
  t.mock.method(console, 'error', () => {});
  const fetch = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 429 }));
  assert.equal((await POST(request(sample))).status, 502);
  fetch.mock.mockImplementation(async () => Response.json({}));
  assert.equal((await POST(request(sample))).status, 502);
  fetch.mock.mockImplementation(async () => { throw new DOMException('mock timeout', 'TimeoutError'); });
  assert.equal((await POST(request(sample))).status, 502);
});
