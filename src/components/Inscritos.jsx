import { useEffect, useState } from 'react'

const semAnimacao = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

// Sobe de 0 até o valor final, uma vez (sem animação para quem pediu menos movimento)
function useContagemCrescente(alvo, duracao = 1400) {
  const [valor, setValor] = useState(0)

  useEffect(() => {
    if (alvo == null || semAnimacao()) return
    let quadro
    const inicio = performance.now()
    const passo = (agora) => {
      const t = Math.min(1, (agora - inicio) / duracao)
      setValor(Math.round(alvo * (1 - (1 - t) ** 3)))
      if (t < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [alvo, duracao])

  return semAnimacao() ? alvo : valor
}

// Selo com o número grande: "87 pessoas já se inscreveram. Falta você!"
export default function Inscritos({ total, passou }) {
  const valor = useContagemCrescente(total)
  if (total == null) return null

  const pessoas = total === 1 ? 'pessoa' : 'pessoas'
  const frase = passou
    ? `${pessoas} se inscreveram. Obrigado!`
    : `${pessoas} já ${total === 1 ? 'se inscreveu' : 'se inscreveram'}.`

  return (
    <p className="nm-inscritos" aria-label={`${total} ${frase}`}>
      <span className="nm-inscritos-numero" aria-hidden="true">{valor}</span>
      <span className="nm-inscritos-texto" aria-hidden="true">
        {frase}
        {!passou && <><br /><strong>Falta você!</strong></>}
      </span>
    </p>
  )
}
