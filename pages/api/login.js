import fs from 'fs'
import path from 'path'

const dbFile = path.join(process.cwd(), 'data', 'users.json')

function ensure() {
  const dir = path.dirname(dbFile)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir)
  if (!fs.existsSync(dbFile)) fs.writeFileSync(dbFile, JSON.stringify([]))
}

export default function handler(req, res) {
  ensure()
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed')
  const { email, password } = req.body || {}
  const raw = fs.readFileSync(dbFile, 'utf-8')
  const users = JSON.parse(raw || '[]')
  const user = users.find(u => u.email === email && u.password === password)
  if (!user) return res.status(401).send('Credenciais inválidas')
  // create a simple token (not secure) for demo purposes
  const token = Buffer.from(JSON.stringify({ email: user.email, name: user.name })).toString('base64')
  return res.status(200).json({ token, user: { email: user.email, name: user.name } })
}
