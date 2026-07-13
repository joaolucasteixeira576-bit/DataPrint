import { seededRandom } from "./metrics";

const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

// Gera um relatório fictício de eficiência para a máquina, mas de forma
// determinística (mesma seed = mesmos números sempre) para parecer um dado
// real já consolidado, e não um valor aleatório a cada abertura da tela.
export function calcularRelatorioSemanal(maquinaId) {
  const rand = seededRandom(`relatorio-${maquinaId}`);

  const dias = DIAS.map((dia) => {
    const eficiencia = Math.round(55 + rand() * 40); // 55–95%
    const produzido = Math.round(600 + rand() * 900);
    const paradaMin = Math.round(10 + rand() * 90);
    return { dia, eficiencia, produzido, paradaMin };
  });

  const mediaEficiencia = Math.round(dias.reduce((acc, d) => acc + d.eficiencia, 0) / dias.length);
  const totalProduzido = dias.reduce((acc, d) => acc + d.produzido, 0);
  const totalParadaMin = dias.reduce((acc, d) => acc + d.paradaMin, 0);

  const disponibilidade = Math.round(60 + rand() * 30);
  const performance = Math.round(60 + rand() * 30);
  const qualidade = Math.round(85 + rand() * 12);

  const melhorDia = dias.reduce((a, b) => (b.eficiencia > a.eficiencia ? b : a));
  const piorDia = dias.reduce((a, b) => (b.eficiencia < a.eficiencia ? b : a));

  return {
    dias,
    mediaEficiencia,
    totalProduzido,
    totalParadaMin,
    oee: { disponibilidade, performance, qualidade },
    melhorDia,
    piorDia,
  };
}
