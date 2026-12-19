import { FiArrowDownLeft, FiArrowUpRight } from "react-icons/fi";
import { useFinance } from "../../contexts/FinanceContext";

const emReais = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const Transacoes = () => {
  const { transacoes } = useFinance();

  return (
    <div>
      <section className="mx-auto my-4 w-full max-w-3xl px-4">
        <h2 className="text-xl font-bold text-slate-900">Últimas transações</h2>
        <p className="text-sm text-slate-500">
          Registro de fluxo financeiro em tempo real
        </p>

        <ul className="mt-4 divide-y divide-slate-100 rounded-2xl bg-white px-4 shadow-lg">
          {transacoes.length === 0 && (
            <li className="py-8 text-center text-sm text-slate-500">
              Nenhuma transação ainda. Adicione a primeira.
            </li>
          )}

          {transacoes.map((t) => {
            const ehRenda = t.TipoTransacao === "renda";

            return (
              <li key={t.id} className="flex items-center gap-3 py-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xl ${
                    ehRenda ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                  }`}
                >
                  {ehRenda ? <FiArrowDownLeft /> : <FiArrowUpRight />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-slate-900">
                    {t.Descriacao}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="rounded-full bg-[#f2f3ff] px-2 py-0.5 text-xs font-medium text-slate-600">
                      {t.categoria}
                    </span>
                  </div>
                </div>
                <p
                  className={`shrink-0 text-base font-bold ${
                    ehRenda ? "text-green-700" : "text-red-600"
                  }`}
                >
                  {ehRenda ? "+" : "-"} {emReais(t.valor)}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
};

export default Transacoes;