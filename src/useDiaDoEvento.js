import { useEffect, useState } from 'react'
import { diasAteEvento, eventoJaPassou } from './utils.js'

function calcular(data) {
  if (eventoJaPassou(data)) return null
  const dias = diasAteEvento(data)
  return dias === 0 ? 'hoje' : dias === 1 ? 'amanha' : null
}

// 'amanha', 'hoje' ou null. Recalcula a cada 30 s, então com a página aberta
// o selo troca sozinho à meia-noite de Brasília (e some quando o evento começa).
export function useDiaDoEvento(data) {
  const [dia, setDia] = useState(() => calcular(data))

  useEffect(() => {
    const id = setInterval(() => setDia(calcular(data)), 30000)
    return () => clearInterval(id)
  }, [data])

  return dia
}
