import React, { useState } from "react";
import { useFinance } from "../../hooks/useFinance";
import {
  type TipoTransacao,
  type Categorias,
} from "../../contexts/FinanceContext";

const Modal = () => {
  const { registrar, toggleModal } = useFinance();

  const [descricao, setdescricao] = useState("");
  const [valor, setValor] = useState("");
  const [TipoTransacao, setTipoTransacao] = useState<TipoTransacao>("renda");
  const [Categoria, setCategoria] = useState<Categorias>("Trabalho/Renda");
  const [erroValor, setErroValor] = useState("");
  const [erroDescricao, setErroDescricao] = useState("");

  const registrarTrasacao = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErroValor("");
    setErroDescricao("");
    const valorN: number = Number(valor);
    let temErro = false;

    if (!descricao.trim()) {
      setErroDescricao("Digite uma descrição.");
      temErro = true;
    }

    if (!valor.trim()) {
      setErroValor("Preencha o campo com um valor.");
      temErro = true;
    } else if (isNaN(valorN) || valorN <= 0) {
      setErroValor("Digite um valor maior que zero.");
      temErro = true;
    }
    if (temErro) return;
    registrar(TipoTransacao, valorN, descricao, Categoria);
    setValor("");
    setdescricao("");
  };

  return (
    <form
      onSubmit={registrarTrasacao}
      className="w-full max-w-md rounded-3xl bg-white p-6 shadow-lg flex flex-col gap-5 text-slate-900"
    >
      <div className="form_entradaOuSaida flex flex-col gap-3">
        <legend className="text-2xl font-bold text-slate-900">
          Nova transação:
        </legend>
        <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          <button
            id="renda"
            type="button"
            onClick={() => setTipoTransacao("renda")}
            className={`rounded-lg py-2.5 text-sm font-semibold transition ${
              TipoTransacao === "renda"
                ? "bg-emerald-400 text-emerald-950 shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Renda
          </button>
          <button
            id="despesa"
            type="button"
            onClick={() => setTipoTransacao("despesa")}
            className={`rounded-lg py-2.5 text-sm font-semibold transition ${
              TipoTransacao === "despesa"
                ? "bg-red-500 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Despesa
          </button>
        </div>
      </div>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="valor"
            className="text-sm font-semibold text-slate-700"
          >
            Valor:
          </label>
          <input
            id="valor"
            type="text"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            className="w-full rounded-2xl bg-slate-100 p-2 text-sm font-semibold"
          />
          {erroValor && <p style={{ color: "red" }}>{erroValor}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="descricao"
            className="text-sm font-semibold text-slate-700"
          >
            Descrição:
          </label>
          <input
            id="descricao"
            type="text"
            value={descricao}
            onChange={(e) => setdescricao(e.target.value)}
            placeholder="Ex: Supermercado Central, Salário..."
            className="w-full rounded-2xl bg-slate-100 p-2 text-sm font-semibold"
          />
          {erroDescricao && <p style={{ color: "red" }}>{erroDescricao}</p>}
        </div>
      </section>

      <div className="categorias flex flex-wrap gap-2">
        {(
          [
            "Trabalho/Renda",
            "Alimentação",
            "Educação",
            "Lazer",
            "Moradia",
            "Saúde",
            "Trasporte",
            "Outros",
          ] as Categorias[]
        ).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategoria(item)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              Categoria === item
                ? "bg-emerald-950 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-3">
        <button
          onClick={() => toggleModal()}
          type="button"
          className="rounded-2xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-200"
        >
          cancelar
        </button>
        <button
          type="submit"
          className="rounded-2xl bg-emerald-950 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-900"
        >
          Salvar
        </button>
      </div>
    </form>
  );
};

export default Modal;
