import Modal from "../../components/Modal";
import { useFinance } from "../../contexts/FinanceContext";
import Transacoes from "../../components/trasacoes";
import { useRegister } from "../../contexts/AuthContext";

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
          <section className="mx-auto max-w-1/2  m-4  rounded-2xl bg-white p-6 shadow-lg">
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

          <Transacoes />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
