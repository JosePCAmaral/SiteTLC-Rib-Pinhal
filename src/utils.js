import conteudo from './conteudo.js'

// Caminho de arquivos da pasta public/ (funciona no GitHub Pages e local)
export function arquivo(caminho) {
  if (!caminho) return ''
  if (/^https?:\/\//.test(caminho)) return caminho
  return import.meta.env.BASE_URL + caminho.replace(/^\//, '')
}

const fuso = 'America/Sao_Paulo'

export function formatarData(iso) {
  return new Date(iso).toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: fuso,
  })
}

export function formatarHora(iso) {
  return new Date(iso).toLocaleTimeString('pt-BR', {
    hour: '2-digit', minute: '2-digit', timeZone: fuso,
  }).replace(':', 'h')
}

export function partesData(iso) {
  const d = new Date(iso)
  return {
    dia: d.toLocaleDateString('pt-BR', { day: '2-digit', timeZone: fuso }),
    mes: d.toLocaleDateString('pt-BR', { month: 'short', timeZone: fuso }).replace('.', ''),
  }
}

export function eventoJaPassou(data) {
  return new Date(data).getTime() < Date.now()
}

// Quantos dias de calendário (horário de Brasília) faltam para o evento:
// 0 = hoje, 1 = amanhã... Vira à meia-noite de Brasília, não 24 h antes do horário.
export function diasAteEvento(data, agora = new Date()) {
  const diaUTC = (d) => {
    const [a, m, dia] = d.toLocaleDateString('en-CA', { timeZone: fuso }).split('-').map(Number)
    return Date.UTC(a, m - 1, dia)
  }
  return Math.round((diaUTC(new Date(data)) - diaUTC(agora)) / 86400000)
}

export function linkInstagram() {
  return `https://instagram.com/${conteudo.instagram}`
}

export function linkWhatsapp() {
  return conteudo.whatsapp ? `https://wa.me/${conteudo.whatsapp.replace(/\D/g, '')}` : ''
}

export function linkMapa(local, cidade) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${local}, ${cidade}`)}`
}

export function linkInscricaoEvento() {
  return conteudo.proximoEvento.linkInscricao || conteudo.linkInscricao
}

// Para onde os botões "Quero participar" levam: a página do próximo evento
// (se existir e o evento ainda não passou) ou o formulário de inscrição.
export function destinoParticipar() {
  const ev = conteudo.proximoEvento
  if (ev.pagina && !eventoJaPassou(ev.data)) return { interno: true, para: ev.pagina }
  return { interno: false, para: conteudo.linkInscricao }
}
