import { useState } from "react";
import { FiArrowDownLeft, FiArrowUpRight } from "react-icons/fi";
import { useFinance } from "../../hooks/useFinance";
import type { Filtro } from "../../contexts/FinanceContext";
import { FiTrash2 } from "react-icons/fi";

const emReais = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const opcoesFiltro: { valor: Filtro; label: string }[] = [
  { valor: "todas", label: "Todas" },
  { valor: "renda", label: "Renda" },
  { valor: "despesa", label: "Despesa" },
];

const Transacoes = () => {
  const { transacoes, Deletetrasacao} = useFinance();
  const [filtro, setFiltro] = useState<Filtro>("todas");

  const transacoesFiltradas =
    filtro === "todas"
      ? transacoes
      : transacoes.filter((t) => t.TipoTransacao === filtro);

  return (
    <section className="h-full w-full rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-slate-900">Últimas transações</h2>

        <div className="flex items-center gap-2">
          {opcoesFiltro.map((opcao) => (
            <button
              key={opcao.valor}
              type="button"
              onClick={() => setFiltro(opcao.valor)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                filtro === opcao.valor
                  ? "bg-emerald-900 text-white"
                  : "bg-[#f2f3ff] text-slate-600 hover:bg-slate-200"
              }`}
            >
              {opcao.label}
    
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-4 divide-y divide-slate-100">
        {transacoesFiltradas.length === 0 && (
          <li className="py-8 text-center text-sm text-slate-500">
            Nenhuma transação encontrada.
          </li>
        )}

        {transacoesFiltradas.map((t) => {
          const ehRenda = t.TipoTransacao === "renda";
          const nomeCategoria =
            t.categoria === "Trasporte" ? "Transporte" : t.categoria;

          return (
            <li key={t.id} className="flex items-center gap-3 py-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg ${
                  ehRenda
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {ehRenda ? <FiArrowDownLeft /> : <FiArrowUpRight />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-900">
                  {t.Descricao}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="rounded-full bg-[#f2f3ff] px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {nomeCategoria}
                  </span>
                </div>
              </div>
              <p
                className={`shrink-0 text-sm font-bold ${
                  ehRenda ? "text-green-700" : "text-red-600"
                }`}
              >
                {ehRenda ? "+" : "-"} {emReais(t.valor)}
              </p>
              <FiTrash2 onClick={() => Deletetrasacao(t.id)} className="w-5 h-5 m-2 cursor-pointer hover:text-red-600 rounded-2xl" />
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default Transacoes;