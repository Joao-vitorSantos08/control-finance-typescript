import Modal from "../../components/Modal";
import CardsResumo from "../../components/CardsResumo";
import DistribuicaoGastos from "../../components/DistribuicaoGastos";
import { useFinance } from "../../hooks/useFinance";
import Transacoes from "../../components/trasacoes";
import { useRegister } from "../../hooks/useRegister";

const Dashboard = () => {
  const { saldo, modal, toggleModal } = useFinance();
  const { user, logout } = useRegister();

  const sair = () => {
    logout();
  };

  return (
    <div>
      <div className="flex justify-around items-center">
        <h1 className="text-3xl font-bold py-5">
          Seja bem-vindo(a), {user?.displayName}
        </h1>
        <button className="shadow-sm w-20 rounded-lg h-full" onClick={sair}>
          Sair
        </button>
      </div>
      <div className="flex">
        <main className="w-full">
          <div className="mx-auto my-4 grid w-full max-w-5xl grid-cols-1 gap-4 px-4 md:grid-cols-3">
            <section className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-lg md:col-span-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Saldo atual disponível
                </p>
                <button
                  type="button"
                  className="rounded-full bg-emerald-700 px-4 py-2 text-xs font-semibold text-white"
                  onClick={() => toggleModal()}
                >
                  + Nova transação
                </button>
              </div>

              <h1 className="mt-4 text-4xl font-extrabold text-emerald-900">
                {saldo.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </h1>

              <p className="absolute top-1/7 left-1/2 -translate-x-1/2 ">
                {modal && <Modal />}
              </p>
            </section>

            <CardsResumo />
          </div>

          <div className="mx-auto my-4 grid w-full max-w-5xl grid-cols-1 items-start gap-4 px-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <Transacoes />
            </div>

            <DistribuicaoGastos />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
