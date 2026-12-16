// Contact form API for itzsandippal.com (Cloudflare Worker + Email Service "send_email" binding).
//   POST /brief   JSON { name, email, business?, service, goal, message?, botcheck? }
//                 -> {"ok":true}  and an email to Sandip's inbox
// No outside form service and no keys: Cloudflare sends the mail from form@notify.itzsandippal.com.

const ORIGINS = ['https://itzsandippal.com', 'https://www.itzsandippal.com']
const TO = 'itzsandip617@gmail.com'
const FROM = { email: 'form@notify.itzsandippal.com', name: 'itzsandippal.com' }

const LIMITS = { name: 100, email: 200, business: 120, service: 60, goal: 60, message: 4000 }

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    Vary: 'Origin',
  }
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...cors(origin) },
  })
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    const origin = req.headers.get('Origin') || ''

    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) })
    if (req.method !== 'POST' || url.pathname !== '/brief') return json({ ok: false, error: 'not found' }, 404, origin)
    if (!ORIGINS.includes(origin)) return json({ ok: false, error: 'origin not allowed' }, 403, origin)

    let data
    try {
      data = await req.json()
    } catch {
      return json({ ok: false, error: 'bad json' }, 400, origin)
    }
    if (!data || typeof data !== 'object') return json({ ok: false, error: 'bad json' }, 400, origin)

    // Honeypot: bots tick the hidden box. Pretend it worked.
    if (data.botcheck) return json({ ok: true }, 200, origin)

    const f = {}
    for (const [k, max] of Object.entries(LIMITS)) {
      const v = typeof data[k] === 'string' ? data[k].trim() : ''
      if (v.length > max) return json({ ok: false, error: `${k} too long` }, 400, origin)
      f[k] = v
    }
    if (!f.name || !f.service || !f.goal) return json({ ok: false, error: 'missing fields' }, 400, origin)
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return json({ ok: false, error: 'bad email' }, 400, origin)

    const rows = [
      ['Name', f.name],
      ['Email', f.email],
      ['Business', f.business || '-'],
      ['Needs help with', f.service],
      ['Goal', f.goal],
      ['Message', f.message || '-'],
    ]
    const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\nReply to this email to answer them directly.'
    const html =
      '<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">' +
      rows
        .map(
          ([k, v]) =>
            `<tr><td style="border:1px solid #ddd;font-weight:bold">${k}</td><td style="border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join('') +
      '</table><p style="font-family:sans-serif;color:#666">Reply to this email to answer them directly.</p>'

    const subject = `New brief: ${f.service} for ${f.name}${f.business ? ` (${f.business})` : ''}`.slice(0, 200)

    try {
      await env.EMAIL.send({ to: TO, from: FROM, replyTo: f.email, subject, text, html })
    } catch (e) {
      console.log('send failed', e && e.code, e && e.message)
      return json({ ok: false, error: 'send failed' }, 502, origin)
    }
    return json({ ok: true }, 200, origin)
  },
}
