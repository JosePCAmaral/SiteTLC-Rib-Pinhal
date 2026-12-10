import { formatarHora } from '../utils.js'

// "Sexta-feira, 11 de dezembro"
function diaCurto(iso) {
  const t = new Date(iso).toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo',
  })
  return t.charAt(0).toUpperCase() + t.slice(1)
}

// Selo da véspera: aparece o dia inteiro antes do evento.
// grande = faixa chamativa do topo da página inicial (precisa da data do evento).
export function SeloAmanha({ grande = false, data }) {
  if (grande) {
    return (
      <div className="selo-grande selo-grande-amanha" role="status">
        <p className="selo-grande-titulo">É amanhã!</p>
        <p className="selo-grande-sub">{diaCurto(data)}, às {formatarHora(data)}</p>
      </div>
    )
  }
  return (
    <div className="nm-selo nm-selo-amanha">
      <p className="nm-selo-titulo">É amanhã!</p>
    </div>
  )
}

// Selo do dia: aparece da meia-noite até a hora do evento
export function SeloHoje({ grande = false, data }) {
  if (grande) {
    return (
      <div className="selo-grande selo-grande-hoje" role="status">
        <p className="selo-grande-titulo">É hoje!</p>
        <p className="selo-grande-sub">Às {formatarHora(data)}. Te esperamos lá!</p>
      </div>
    )
  }
  return (
    <div className="nm-selo nm-selo-hoje">
      <p className="nm-selo-titulo">É hoje!</p>
    </div>
  )
}

export default function SelosDoDia({ dia, grande = false, data }) {
  if (dia === 'amanha') return <SeloAmanha grande={grande} data={data} />
  if (dia === 'hoje') return <SeloHoje grande={grande} data={data} />
  return null
}
