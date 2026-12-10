// GET /api/inscritos -> { "total": 87 }  (ou { "total": null } se indisponível)
//
// O número vem do Apps Script da planilha de inscrições
// (ferramentas/contador-inscritos.gs), cuja URL fica no segredo INSCRITOS_URL.
// A planilha em si nunca é lida aqui: o script já devolve só o total.
// O resultado fica em cache por alguns minutos para não chamar o Google a cada visita.

const CACHE_SEGUNDOS = 300
const MAXIMO_PLAUSIVEL = 100000

export async function tratarInscritos(request, env, ctx) {
  if (request.method !== 'GET') {
    return Response.json({ erro: 'Método não permitido.' }, { status: 405, headers: { Allow: 'GET' } })
  }
  if (!env.INSCRITOS_URL) return responder(null)

  const cache = caches.default
  const chaveCache = new Request(new URL('/api/inscritos', request.url).toString())
  const salvo = await cache.match(chaveCache)
  if (salvo) return salvo

  const total = await buscarTotal(env.INSCRITOS_URL)
  const resposta = responder(total)
  if (total !== null) ctx.waitUntil(cache.put(chaveCache, resposta.clone()))
  return resposta
}

async function buscarTotal(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(8000) })
    if (!r.ok) {
      console.error('Contador de inscritos: resposta', r.status)
      return null
    }
    const dados = await r.json()
    if (Number.isInteger(dados.total) && dados.total >= 0 && dados.total < MAXIMO_PLAUSIVEL) return dados.total
    console.error('Contador de inscritos: resposta inesperada', dados.erro || '')
  } catch (e) {
    console.error('Contador de inscritos: falha ao buscar', e)
  }
  return null
}

function responder(total) {
  return Response.json(
    { total },
    { headers: { 'Cache-Control': total === null ? 'no-store' : `public, max-age=${CACHE_SEGUNDOS}` } },
  )
}
