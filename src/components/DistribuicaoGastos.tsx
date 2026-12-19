import { useMemo } from "react";
import { useFinance } from "../hooks/useFinance";
import type { Categorias } from "../contexts/FinanceContext";

type CategoriaDespesa = {
  chave: Categorias;
  label: string;
};

// Mapeia o valor salvo no contexto ("Trasporte") para o rótulo exibido
const categoriasDeDespesa: CategoriaDespesa[] = [
  { chave: "Alimentação", label: "Alimentação" },
  { chave: "Moradia", label: "Moradia" },
  { chave: "Saúde", label: "Saúde" },
  { chave: "Educação", label: "Educação" },
  { chave: "Trasporte", label: "Transporte" },
  { chave: "Lazer", label: "Lazer" },
  { chave: "Outros", label: "Outros" },
];

const formatarEmReais = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const obterCorDaBarra = (porcentagem: number) => {
  if (porcentagem >= 10) return "bg-emerald-800";
  if (porcentagem >= 5) return "bg-emerald-700";
  return "bg-emerald-400";
};

const DistribuicaoGastos = () => {
  const { transacoes } = useFinance();

  const distribuicao = useMemo(() => {
    const despesas = transacoes.filter(
      (transacao) => transacao.TipoTransacao === "despesa",
    );
    const totalDespesas = despesas.reduce(
      (soma, transacao) => soma + transacao.valor,
      0,
    );

    const totaisPorCategoria = despesas.reduce<Record<string, number>>(
      (acumulado, transacao) => {
        acumulado[transacao.categoria] =
          (acumulado[transacao.categoria] ?? 0) + transacao.valor;
        return acumulado;
      },
      {},
    );

    return categoriasDeDespesa
      .map(({ chave, label }) => {
        const total = totaisPorCategoria[chave] ?? 0;
        const porcentagemExata =
          totalDespesas > 0 ? (total / totalDespesas) * 100 : 0;

        return {
          chave,
          label,
          total,
          porcentagem: Math.round(porcentagemExata),
          larguraBarra: Math.min(porcentagemExata, 100),
        };
      })
      .sort((a, b) => b.total - a.total);
  }, [transacoes]);

  return (
    <section className="h-full w-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-900">
        Distribuição de Gastos
      </h2>

      <ul className="mt-5 flex flex-col gap-4">
        {distribuicao.map((item) => (
          <li key={item.chave}>
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-slate-600">{item.label}</span>
              <span className="font-semibold text-slate-900">
                {formatarEmReais(item.total)} ({item.porcentagem}%)
              </span>
            </div>

            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#eef0fb]">
              {item.larguraBarra > 0 && (
                <div
                  className={`h-full rounded-full transition-all duration-300 ${obterCorDaBarra(item.porcentagem)}`}
                  style={{ width: `${item.larguraBarra}%` }}
                />
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default DistribuicaoGastos;
