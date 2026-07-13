// Dados fixos (mock) apenas para demonstração do protótipo.
// Estrutura pensada para, no futuro, ser substituída por chamadas de API
// sem alterar as telas (basta trocar a fonte destes objetos).

export const PERFIS = [
  { key: "producao", label: "Produção", icon: "cog" },
  { key: "manutencao", label: "Mecânica", icon: "wrench" },
  { key: "adm", label: "ADM", icon: "shield-account" },
];

export const USUARIOS_MOCK = {
  producao: { matricula: "28012310", nome: "Daniel da Silva", nivel: "III" },
  manutencao: { matricula: "60712245", nome: "Marcos Herriger", nivel: "II" },
  adm: { matricula: "10098231", nome: "Camila Duarte", nivel: "Gestor" },
};

export const MOTIVOS_PARADA = [
  { key: "manutencao", label: "Manutenção", color: "alert" },
  { key: "ajuste", label: "Ajuste de máquina", color: "warn" },
  { key: "outros", label: "Outros", color: "info" },
];

export const MAQUINA_INICIAL = {
  id: "130",
  setor: "ESTAMPARIA",
  status: "operando", // operando | parado | manutencao
  tempoOperacaoSeg: 5 * 3600 + 38 * 60 + 28,
  paradas: { manutencao: 90, ajuste: 45, outros: 12 }, // segundos acumulados
  // eficiência não é mais um valor fixo: veja src/utils/metrics.js (calcularMetricas)
  pecasEntregues: 4415,
  sucata: 112,
  lote: {
    peca: "T-*15",
    bitola: "35 MM",
    volumeLote: 12000,
    produzido: 4415,
    entregaLote: "23/05/2025",
  },
  operador: USUARIOS_MOCK.producao,
};

// producao: o que o gestor vê ao abrir cada máquina no monitoramento.
// - operando   -> peça atual e progresso do lote
// - parado     -> motivo da parada
// - manutencao -> técnico responsável e nº do chamado em andamento
export const MAQUINAS_LISTA = [
  { id: "103", setor: "ESTAMPARIA", status: "operando", producao: { peca: "T-*15", bitola: "35 MM", produzido: 3210, volumeLote: 8000 } },
  { id: "110", setor: "ESTAMPARIA", status: "manutencao", producao: { tecnico: "Marcos Herriger", chamado: "73180" } },
  { id: "127", setor: "USINAGEM", status: "operando", producao: { peca: "P-22", bitola: "18 MM", produzido: 5540, volumeLote: 6000 } },
  { id: "106", setor: "ESTAMPARIA", status: "parado", producao: { motivoParada: "Ajuste de máquina" } },
  { id: "112", setor: "ESTAMPARIA", status: "operando", producao: { peca: "T-*10", bitola: "28 MM", produzido: 1120, volumeLote: 10000 } },
  { id: "125", setor: "USINAGEM", status: "operando", producao: { peca: "P-30", bitola: "22 MM", produzido: 7800, volumeLote: 8000 } },
  { id: "107", setor: "ESTAMPARIA", status: "operando", producao: { peca: "T-*15", bitola: "35 MM", produzido: 4200, volumeLote: 12000 } },
  { id: "130", setor: "ESTAMPARIA", status: "operando", producao: { peca: "T-*15", bitola: "35 MM", produzido: 4415, volumeLote: 12000 } },
  { id: "237", setor: "USINAGEM", status: "parado", producao: { motivoParada: "Aguardando matéria-prima" } },
  { id: "108", setor: "ESTAMPARIA", status: "operando", producao: { peca: "T-*08", bitola: "40 MM", produzido: 2990, volumeLote: 9000 } },
  { id: "140", setor: "ESTAMPARIA", status: "manutencao", producao: { tecnico: "Marcos Herriger", chamado: "73201" } },
  { id: "238", setor: "USINAGEM", status: "operando", producao: { peca: "P-30", bitola: "22 MM", produzido: 6100, volumeLote: 7000 } },
];

export const PROCESSO_ROTA = [
  { maquina: "103", etapa: "CORTE DE TARUGO" },
  { maquina: "153", etapa: "PREPARO PARA FORMAR" },
  { maquina: "145", etapa: "FORMAR T" },
  { maquina: "110", etapa: "CORTE DE PONTA" },
  { maquina: "130", etapa: "FECHAMENTO DAS BOLSAS", atual: true },
  { maquina: "141", etapa: "CALIBRAGEM DE BOLSA", proximo: true },
  { maquina: "POLIMENTO", etapa: "LIMPEZA" },
  { maquina: "EMBALAGEM", etapa: "FIM DE PROCESSO" },
];

export const CHAMADOS_MOCK = [
  {
    id: "73256",
    maquina: "130",
    setor: "ESTAMPARIA",
    status: "aceitar", // aceitar | em_manutencao | parada
    tempoEsperaMin: 5,
    tipo: "eletrica",
    descricao:
      "Motor 3 apresentando mau funcionamento. Apresenta vibração com intensidade, necessita intervenção imediata.",
    producaoParada: true,
    equipamentoParado: true,
    dataAbertura: "23/05/2025",
    horaAbertura: "15:42",
  },
  {
    id: "73201",
    maquina: "153",
    setor: "ESTAMPARIA",
    status: "parada",
    tempoEsperaMin: 5,
    tipo: "mecanica",
    descricao: "Máquina parada aguardando peça de reposição.",
    producaoParada: true,
    equipamentoParado: true,
    dataAbertura: "23/05/2025",
    horaAbertura: "07:38",
  },
  {
    id: "73180",
    maquina: "127",
    setor: "USINAGEM",
    status: "em_manutencao",
    tempoEsperaMin: 42,
    tipo: "mecanica",
    descricao: "Ajuste de calibração após troca de ferramenta.",
    producaoParada: false,
    equipamentoParado: false,
    dataAbertura: "23/05/2025",
    horaAbertura: "09:05",
  },
  {
    id: "73140",
    maquina: "238",
    setor: "USINAGEM",
    status: "aceitar",
    tempoEsperaMin: 6,
    tipo: "eletrica",
    descricao: "Ruído anormal no eixo principal durante operação.",
    producaoParada: false,
    equipamentoParado: false,
    dataAbertura: "23/05/2025",
    horaAbertura: "11:21",
  },
];

// Histórico de manutenções por máquina — fictício, simulando o acúmulo das
// Ordens de Serviço que os operadores foram abrindo ao longo do tempo.
export const HISTORICO_OS_POR_MAQUINA = {
  103: [
    { id: "71042", data: "05/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Troca de rolamento do eixo principal.", duracaoMin: 95, pecasSubstituidas: "Rolamento 6205", status: "Concluída" },
    { id: "69988", data: "22/04/2025", tipo: "eletrica", tecnico: "Marcos Herriger", descricao: "Substituição de sensor de posição.", duracaoMin: 40, pecasSubstituidas: "Sensor indutivo", status: "Concluída" },
  ],
  106: [
    { id: "72510", data: "23/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Ajuste de tensão da correia.", duracaoMin: 25, pecasSubstituidas: "—", status: "Concluída" },
    { id: "70120", data: "11/05/2025", tipo: "eletrica", tecnico: "Marcos Herriger", descricao: "Reaperto de conexões do painel elétrico.", duracaoMin: 30, pecasSubstituidas: "—", status: "Concluída" },
    { id: "68870", data: "02/04/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Lubrificação geral e troca de filtro.", duracaoMin: 50, pecasSubstituidas: "Filtro de óleo", status: "Concluída" },
  ],
  110: [
    { id: "73180", data: "23/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Ajuste de calibração após troca de ferramenta.", duracaoMin: 42, pecasSubstituidas: "—", status: "Em andamento" },
    { id: "71890", data: "14/05/2025", tipo: "eletrica", tecnico: "Marcos Herriger", descricao: "Substituição de contator do motor principal.", duracaoMin: 60, pecasSubstituidas: "Contator 32A", status: "Concluída" },
  ],
  127: [
    { id: "72990", data: "20/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Troca de correia de transmissão.", duracaoMin: 55, pecasSubstituidas: "Correia sincronizada", status: "Concluída" },
  ],
  130: [
    { id: "73256", data: "23/05/2025", tipo: "eletrica", tecnico: "Marcos Herriger", descricao: "Motor 3 com mau funcionamento, vibração intensa.", duracaoMin: 75, pecasSubstituidas: "Motor elétrico 3CV", status: "Concluída" },
    { id: "71355", data: "09/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Ajuste no sistema de fechamento das bolsas.", duracaoMin: 38, pecasSubstituidas: "—", status: "Concluída" },
    { id: "69410", data: "18/04/2025", tipo: "eletrica", tecnico: "Marcos Herriger", descricao: "Manutenção preventiva do painel de controle.", duracaoMin: 45, pecasSubstituidas: "Fusível 10A", status: "Concluída" },
  ],
  140: [
    { id: "73201", data: "23/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Máquina parada aguardando peça de reposição.", duracaoMin: 0, pecasSubstituidas: "Pendente", status: "Em andamento" },
  ],
  237: [
    { id: "72340", data: "17/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Verificação de ruído anormal no eixo.", duracaoMin: 33, pecasSubstituidas: "—", status: "Concluída" },
  ],
  238: [
    { id: "73140", data: "23/05/2025", tipo: "eletrica", tecnico: "Marcos Herriger", descricao: "Ruído anormal no eixo principal durante operação.", duracaoMin: 28, pecasSubstituidas: "Rolamento 6202", status: "Concluída" },
    { id: "70650", data: "01/05/2025", tipo: "mecanica", tecnico: "Marcos Herriger", descricao: "Troca preventiva de vedações.", duracaoMin: 40, pecasSubstituidas: "Kit de vedação", status: "Concluída" },
  ],
};
