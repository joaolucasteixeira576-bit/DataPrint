// Cálculo real de eficiência, derivado dos próprios dados da máquina — nada fixo/mockado.
// Modelo OEE simplificado:
//   Disponibilidade = tempo operando / (tempo operando + tempo parado)
//   Qualidade       = peças boas / (peças boas + sucata)
//   Eficiência      = Disponibilidade × Qualidade
export function calcularMetricas(maquina) {
  const totalParadasSeg =
    (maquina.paradas?.manutencao || 0) + (maquina.paradas?.ajuste || 0) + (maquina.paradas?.outros || 0);
  const tempoTotalSeg = maquina.tempoOperacaoSeg + totalParadasSeg;

  const disponibilidade = tempoTotalSeg > 0 ? maquina.tempoOperacaoSeg / tempoTotalSeg : 0;

  const totalProduzido = (maquina.pecasEntregues || 0) + (maquina.sucata || 0);
  const qualidade = totalProduzido > 0 ? maquina.pecasEntregues / totalProduzido : 1;

  const eficiencia = Math.round(disponibilidade * qualidade * 100);

  const horasOperacao = maquina.tempoOperacaoSeg / 3600;
  const pecasPorHora = horasOperacao > 0 ? Math.round(maquina.pecasEntregues / horasOperacao) : 0;

  return {
    disponibilidade: Math.round(disponibilidade * 100),
    qualidade: Math.round(qualidade * 100),
    eficiencia,
    pecasPorHora,
  };
}

// Gerador pseudo-aleatório determinístico (seed = id da máquina), para que os
// dados fictícios de relatório sejam estáveis entre renders/aberturas de tela.
export function seededRandom(seed) {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i);
  }
  let state = h >>> 0;
  return function () {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
