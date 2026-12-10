import { useEffect, useState } from 'react'

// Busca o número de inscritos em /api/inscritos (Worker do Cloudflare).
// Devolve null enquanto carrega, se der erro ou se o contador não estiver configurado.
// Em "npm run dev" (sem o Worker) também fica null, e o contador some.
export function useInscritos() {
  const [total, setTotal] = useState(null)

  useEffect(() => {
    let ativo = true
    fetch('/api/inscritos')
      .then((r) => (r.ok ? r.json() : null))
      .then((dados) => {
        if (ativo && Number.isInteger(dados?.total)) setTotal(dados.total)
      })
      .catch(() => {})
    return () => { ativo = false }
  }, [])

  return total
}
