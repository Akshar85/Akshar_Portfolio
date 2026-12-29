import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import contactHandler, { type ContactRequest, type ContactResponse } from './api/contact.ts'

function localContactApi(): Plugin {
  return {
    name: 'local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (request, response, next) => {
        const chunks: Buffer[] = []
        let size = 0
        let tooLarge = false
        request.on('data', chunk => {
          if (tooLarge) return
          size += chunk.length
          if (size > 12_000) {
            tooLarge = true
            response.statusCode = 413
            response.setHeader('Content-Type', 'application/json; charset=utf-8')
            response.end(JSON.stringify({ error: 'Message is too large.' }))
            return
          }
          chunks.push(Buffer.from(chunk))
        })
        request.on('end', () => {
          if (tooLarge) return
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown
            Object.assign(request, { body })
            const apiResponse = response as ContactResponse
            apiResponse.status = code => { apiResponse.statusCode = code; return apiResponse }
            apiResponse.json = payload => {
              apiResponse.setHeader('Content-Type', 'application/json; charset=utf-8')
              apiResponse.end(JSON.stringify(payload))
            }
            void contactHandler(request as ContactRequest, apiResponse).catch(next)
          } catch {
            response.statusCode = 400
            response.setHeader('Content-Type', 'application/json; charset=utf-8')
            response.end(JSON.stringify({ error: 'Invalid JSON request.' }))
          }
        })
        request.on('error', next)
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), 'SMTP_'))
  return { plugins: [react(), tailwindcss(), localContactApi()] }
})
