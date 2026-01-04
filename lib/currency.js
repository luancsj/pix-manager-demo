// Formata valor para moeda brasileira
export function formatCurrency(value) {
  if (!value) return ''
  const numValue = parseFloat(value)
  if (isNaN(numValue)) return ''
  return numValue.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

// Aplica máscara monetária enquanto digita
export function maskCurrency(value) {
  if (!value) return ''
  
  // Remove tudo que não é dígito
  let digits = value.replace(/\D/g, '')
  
  // Converte para centavos
  let cents = parseInt(digits || '0')
  
  // Converte para reais
  let reais = cents / 100
  
  // Formata
  return reais.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

// Remove a formatação e retorna o valor numérico
export function parseCurrency(formattedValue) {
  if (!formattedValue) return 0
  
  // Remove "R$", pontos e substitui vírgula por ponto
  const cleaned = formattedValue
    .replace('R$', '')
    .replace(/\./g, '')
    .replace(',', '.')
    .trim()
  
  return parseFloat(cleaned) || 0
}
