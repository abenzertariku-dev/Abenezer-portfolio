import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import type { Plugin } from 'vite'
import type { IncomingMessage, ServerResponse } from 'node:http'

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

function readBody(req: IncomingMessage, limit = 16_384): Promise<string> {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => {
      size += chunk.length
      if (size > limit) {
        reject(new Error('Payload too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function sendJson(res: ServerResponse, status: number, body: Record<string, unknown>) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.end(JSON.stringify(body))
}

function telegramContactPlugin(): Plugin {
  return {
    name: 'telegram-contact-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'POST' || req.url?.split('?')[0] !== '/api/contact') {
          next()
          return
        }

        try {
          const env = loadEnv(server.config.mode, server.config.envDir, '')
          const token = env.TELEGRAM_BOT_TOKEN || env.telegram_bot_token
          const chatId = env.TELEGRAM_CHAT_ID || env.telegram_chat_id

          if (!token || !chatId) {
            sendJson(res, 503, {
              ok: false,
              error: 'Telegram is not configured. Add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID to .env.',
            })
            return
          }

          let parsed: ContactPayload
          try {
            parsed = JSON.parse(await readBody(req)) as ContactPayload
          } catch {
            sendJson(res, 400, { ok: false, error: 'Invalid JSON body.' })
            return
          }

          const payload = parseContactPayload(parsed)
          if (!payload) {
            sendJson(res, 400, { ok: false, error: 'Please send a valid name, email, and message.' })
            return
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
            sendJson(res, 502, { ok: false, error: 'Telegram could not deliver the message right now.' })
            return
          }

          sendJson(res, 200, { ok: true })
        } catch (error) {
          console.error('Contact endpoint error:', error instanceof Error ? error.message : error)
          sendJson(res, 500, { ok: false, error: 'Unexpected server error.' })
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), telegramContactPlugin()],
})
