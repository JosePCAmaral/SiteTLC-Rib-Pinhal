// =====================================================================
//  Contador de inscritos — Google Apps Script
// ---------------------------------------------------------------------
//  Roda DENTRO da planilha de inscrições e devolve SÓ o número de
//  inscritos: { "total": 87 }. Nenhum nome, telefone ou e-mail sai daqui.
//
//  Como instalar (uma vez só):
//   1. Abra a planilha > Extensões > Apps Script.
//   2. Apague o que estiver lá e cole este arquivo inteiro.
//   3. Troque o valor de CHAVE abaixo por um texto aleatório. Gere um com:
//        node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"
//   4. Confira ID_DA_ABA: é o número depois de "gid=" no link da aba.
//   5. Implantar > Nova implantação > tipo "App da Web":
//        Executar como: Eu
//        Quem pode acessar: Qualquer pessoa
//      Autorize quando pedir e copie a "URL do app da Web" (termina em /exec).
//   6. Monte a URL final:  <URL do app da Web>?chave=<sua CHAVE>
//      e cadastre como segredo INSCRITOS_URL (veja .env.example).
//
//  Mudou este código? Implantar > Gerenciar implantações > editar (lápis)
//  > Versão: "Nova versão". Assim a URL continua a mesma.
// =====================================================================

/**
 * Limita a permissão do script a ESTA planilha (sem acesso às outras do Drive).
 * @OnlyCurrentDoc
 */

const ID_DA_ABA = 282973286
const CHAVE = 'TROQUE-POR-UM-TEXTO-ALEATORIO'

function doGet(e) {
  if (!e || !e.parameter || e.parameter.chave !== CHAVE) {
    return responder({ erro: 'não autorizado' })
  }

  const aba = SpreadsheetApp.getActive().getSheets().find((a) => a.getSheetId() === ID_DA_ABA)
  if (!aba) return responder({ erro: 'aba não encontrada' })

  // Conta as linhas com algo na coluna A (no Forms, é o carimbo de data/hora),
  // ignorando o cabeçalho e linhas vazias.
  const ultima = aba.getLastRow()
  const total = ultima < 2
    ? 0
    : aba.getRange(2, 1, ultima - 1, 1).getValues().filter((linha) => String(linha[0]).trim() !== '').length

  return responder({ total })
}

function responder(dados) {
  return ContentService.createTextOutput(JSON.stringify(dados)).setMimeType(ContentService.MimeType.JSON)
}
