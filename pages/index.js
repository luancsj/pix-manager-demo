import { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import MoneyInput from '../components/ui/MoneyInput'
import PixTable from '../components/ui/Table'
import { useAuth } from '../components/auth/AuthProvider'
import Header from '../components/layout/Header'
import { useRouter } from 'next/router'

async function fetchPix() {
  const res = await fetch('/api/pix')
  if (!res.ok) throw new Error('Erro ao carregar pix')
  return res.json()
}

async function createPix(payload) {
  const res = await fetch('/api/pix', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Erro ao criar pix')
  return res.json()
}

export default function Home() {
  const router = useRouter()
  const { user } = useAuth()
  useEffect(() => {
    if (!user) router.replace('/login')
  }, [user, router])
  if (!user) return null
  const queryClient = useQueryClient()
  const { data = [], isLoading } = useQuery(['pix'], fetchPix)
  const mutation = useMutation(createPix, {
    onSuccess: () => queryClient.invalidateQueries(['pix'])
  })

  const [amount, setAmount] = useState('')
  const [desc, setDesc] = useState('')

  const handleCreate = async () => {
    if (!amount) return
    mutation.mutate({ amount: Number(amount), description: desc })
    setAmount('')
    setDesc('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 sm:p-6 md:p-8">
      <div className="max-w-5xl mx-auto">
        <Header />
        
        {/* Card de Novo PIX */}
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 mb-4 sm:mb-6 border border-slate-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4 sm:mb-5">
            <div className="bg-sky-100 p-3 rounded-lg">
              <svg className="w-6 h-6 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-800">Gerar Nova Transação PIX</h1>
              <p className="text-xs sm:text-sm text-slate-500">Preencha os dados abaixo para criar um novo PIX</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">Valor</label>
              <MoneyInput 
                value={amount} 
                onChange={e => setAmount(e.target.value)} 
                placeholder="R$ 0,00" 
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-2">Descrição</label>
              <Input 
                value={desc} 
                onChange={e => setDesc(e.target.value)} 
                placeholder="Ex: Pagamento de serviços"
                className="border-slate-300 focus:ring-sky-400" 
              />
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button 
              onClick={handleCreate} 
              disabled={mutation.isLoading || !amount}
              className="w-full sm:w-auto px-6 py-2.5 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              {mutation.isLoading ? 'Gerando...' : 'Gerar PIX'}
            </Button>
          </div>
        </div>

        {/* Card de Transações */}
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-sky-600 to-sky-700 px-4 sm:px-6 py-4">
            <h2 className="text-lg sm:text-xl font-bold text-white">Histórico de Transações</h2>
            <p className="text-sky-100 text-xs sm:text-sm">Todas as suas transações PIX</p>
          </div>
          <div className="p-4 sm:p-6">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
              </div>
            ) : data.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 text-slate-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <p className="text-slate-500 font-medium text-sm sm:text-base">Nenhuma transação ainda</p>
                <p className="text-slate-400 text-xs sm:text-sm">Crie sua primeira transação PIX acima</p>
              </div>
            ) : (
              <PixTable data={data} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
