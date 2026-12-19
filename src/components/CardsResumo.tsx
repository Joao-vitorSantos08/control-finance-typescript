import { useMemo } from "react";
import { FiArrowUp, FiPlus } from "react-icons/fi";
import { useFinance } from "../hooks/useFinance";

const formatarEmReais = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const CardsResumo = () => {
  const { transacoes } = useFinance();

  const { totalReceitas, totalDespesas } = useMemo(() => {
    return transacoes.reduce(
      (acumulado, transacao) => {
        if (transacao.TipoTransacao === "renda") {
          acumulado.totalReceitas += transacao.valor;
        } else {
          acumulado.totalDespesas += transacao.valor;
        }
        return acumulado;
      },
      { totalReceitas: 0, totalDespesas: 0 },
    );
  }, [transacoes]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg text-green-700">
            <FiPlus />
          </div>
          <span className="text-sm font-medium text-slate-600">Receitas</span>
        </div>
        <p className="text-2xl font-bold text-green-700">
          + {formatarEmReais(totalReceitas)}
        </p>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-lg text-red-600">
            <FiArrowUp />
          </div>
          <span className="text-sm font-medium text-slate-600">Despesas</span>
        </div>
        <p className="text-2xl font-bold text-red-600">
          - {formatarEmReais(totalDespesas)}
        </p>
      </div>
    </div>
  );
};

export default CardsResumo;
