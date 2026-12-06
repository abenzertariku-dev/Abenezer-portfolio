const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

interface ContactPayload {
  name?: unknown
  email?: unknown
  message?: unknown
}

function parseContactPayload(value: ContactPayload): { name: string; email: string; message: string } | null {
  const name = typeof value.name === 'string' ? value.name.trim() : ''
  const email = typeof value.email === 'string' ? value.email.trim() : ''
  const message = typeof value.message === 'string' ? value.message.trim() : ''
  if (!name || !email || !message) return null
  if (name.length > 120 || email.length > 200 || message.length > 4000) return null
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null
  return { name, email, message }
}

export async function POST(request: Request): Promise<Response> {
  const token = process.env.TELEGRAM_BOT_TOKEN || process.env.telegram_bot_token
  const chatId = process.env.TELEGRAM_CHAT_ID || process.env.telegram_chat_id

  if (!token || !chatId) {
    return Response.json(
      { ok: false, error: 'Telegram is not configured on the server.' },
      { status: 503 },
    )
  }

  let data: ContactPayload
  try {
    data = (await request.json()) as ContactPayload
  } catch {
    return Response.json({ ok: false, error: 'Invalid JSON body.' }, { status: 400 })
  }

  const payload = parseContactPayload(data)
  if (!payload) {
    return Response.json(
      { ok: false, error: 'Please send a valid name, email, and message.' },
      { status: 400 },
    )
  }

  const text = [
    '<b>New portfolio message</b>',
    '',
    `<b>Name:</b> ${escapeHtml(payload.name)}`,
    `<b>Email:</b> ${escapeHtml(payload.email)}`,
    '',
    '<b>Message:</b>',
    escapeHtml(payload.message),
  ].join('\n')

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  })

  if (!response.ok) {
    console.error('Telegram sendMessage failed with status', response.status)
    return Response.json(
      { ok: false, error: 'Telegram could not deliver the message right now.' },
      { status: 502 },
    )
  }

  return Response.json({ ok: true })
}
