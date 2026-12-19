import { useState } from "react";
import { FiCreditCard, FiEye, FiEyeOff, FiLogOut } from "react-icons/fi";
import Modal from "../../components/Modal";
import CardsResumo from "../../components/CardsResumo";
import DistribuicaoGastos from "../../components/DistribuicaoGastos";
import { useFinance } from "../../hooks/useFinance";
import Transacoes from "../../components/trasacoes";
import { useRegister } from "../../hooks/useRegister";

const Dashboard = () => {
  const { saldo, modal, toggleModal } = useFinance();
  const { user, logout } = useRegister();
  const [mostrarSaldo, setMostrarSaldo] = useState(true);

  const inicialUsuario = user?.displayName?.charAt(0).toUpperCase() || "U";

  const sair = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-[#f8f9fc] py-8">
      <div className="mx-auto w-full max-w-5xl px-4">
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-900 text-lg font-semibold text-white">
              {inicialUsuario}
            </div>
            <h1 className="text-3xl font-bold text-slate-900">
              Olá, {user?.displayName}
            </h1>
          </div>

          <button
            type="button"
            onClick={sair}
            className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <FiLogOut />
            Sair
          </button>
        </header>

        <main className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <section className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:col-span-2">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <FiCreditCard className="text-sm" />
                  <span>Saldo atual disponível</span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="cursor-pointer rounded-full bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                    onClick={() => toggleModal()}
                  >
                    + Nova transação
                  </button>
                  <button
                    type="button"
                    onClick={() => setMostrarSaldo(!mostrarSaldo)}
                    className="cursor-pointer text-lg text-slate-500 hover:text-slate-800"
                    aria-label="Mostrar ou ocultar saldo"
                  >
                    {mostrarSaldo ? <FiEye /> : <FiEyeOff />}
                  </button>
                </div>
              </div>

              <p className="mt-10 text-4xl font-bold text-slate-900">
                {mostrarSaldo
                  ? saldo.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })
                  : "R$ ••••••"}
              </p>
            </section>

            <CardsResumo />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="md:col-span-2">
              <Transacoes />
            </div>

            <DistribuicaoGastos />
          </div>
        </main>
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <Modal />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
