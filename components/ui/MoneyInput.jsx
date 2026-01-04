export default function MoneyInput({ value, onChange, placeholder, className = '', ...props }) {
  const handleChange = (e) => {
    const input = e.target.value
    
    // Remove tudo que não é dígito
    const digits = input.replace(/\D/g, '')
    
    // Limita a 10 dígitos (99.999.999,99)
    const limitedDigits = digits.slice(0, 10)
    
    // Converte para centavos
    const cents = parseInt(limitedDigits || '0')
    
    // Converte para reais
    const reais = cents / 100
    
    // Formata visualmente
    const formatted = reais.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })
    
    // Passa o valor numérico para o onChange
    onChange({
      target: {
        value: reais.toString()
      },
      formatted,
      numeric: reais
    })
  }
  
  // Formata o valor de exibição
  const displayValue = value
    ? parseFloat(value).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    : ''
  
  return (
    <input
      type="text"
      value={displayValue}
      onChange={handleChange}
      placeholder={placeholder}
      className={`px-4 py-2.5 border border-slate-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all ${className}`}
      {...props}
    />
  )
}
