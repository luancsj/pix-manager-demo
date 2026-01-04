import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'data')
const dbFile = path.join(dataDir, 'pix.json')

function ensureDb() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir)
  if (!fs.existsSync(dbFile)) fs.writeFileSync(dbFile, JSON.stringify([]))
}

export default function handler(req, res) {
  ensureDb()
  if (req.method === 'GET') {
    const raw = fs.readFileSync(dbFile, 'utf-8')
    const items = JSON.parse(raw)
    return res.status(200).json(items)
  }

  if (req.method === 'POST') {
    const body = req.body || {}
    const raw = fs.readFileSync(dbFile, 'utf-8')
    const items = JSON.parse(raw)
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2,8)
    const newItem = {
      id,
      amount: body.amount || 0,
      description: body.description || '',
      createdAt: new Date().toISOString(),
      pixKey: 'pix_' + id
    }
    items.unshift(newItem)
    fs.writeFileSync(dbFile, JSON.stringify(items, null, 2))
    return res.status(201).json(newItem)
  }

  res.setHeader('Allow', ['GET','POST'])
  res.status(405).end('Method Not Allowed')
}
