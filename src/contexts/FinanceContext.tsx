import { createContext, type ReactNode, useEffect, useState } from "react";
import { db } from "../service/firebaseConnection";
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  doc,
  deleteDoc,
} from "firebase/firestore";
import { useRegister } from "../hooks/useRegister";

export type TipoTransacao = "renda" | "despesa";

export type Categorias =
  | "Alimentação"
  | "Moradia"
  | "Saúde"
  | "Trasporte"
  | "Trabalho/Renda"
  | "Lazer"
  | "Educação"
  | "Outros";

export type Filtro = "todas" | TipoTransacao;

type Trasacaoes = {
  id: string;
  TipoTransacao: TipoTransacao;
  valor: number;
  Descricao: string;
  categoria: Categorias;
};
type FinanceContextType = {
  saldo: number;
  transacoes: Trasacaoes[];
  modal: boolean;
  toggleModal: () => void;
  Deletetrasacao: (id: string) => Promise<void>;
  registrar: (
    TipoTransacao: TipoTransacao,
    valor: number,
    Descricao: string,
    categoria: Categorias,
  ) => void;
};

export const FinanceContex = createContext<FinanceContextType | undefined>(
  undefined,
);

export const FinanceContexProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [saldo, setSaldo] = useState(0);
  const [transacoes, setTransacoes] = useState<Trasacaoes[]>([]);
  const { user } = useRegister();

  useEffect(() => {
    const historicoTransacoes = async () => {
      if (!user) {
        setTransacoes([]);
        setSaldo(0);
        return;
      }

      const transacoesRef = collection(db, "transacao");

      const q = query(transacoesRef, where("userID", "==", user.uid));

      const snapshot = await getDocs(q);

      const listaTransacoes: Trasacaoes[] = [];

      snapshot.forEach((doc) => {
        listaTransacoes.push({
          id: doc.id,
          TipoTransacao: doc.data().TipoTransacao,
          valor: doc.data().valor,
          Descricao: doc.data().Descricao,
          categoria: doc.data().categoria,
        });
      });
      const novoSaldo = listaTransacoes.reduce((total, item) => {
        return item.TipoTransacao === "despesa"
          ? total - item.valor
          : total + item.valor;
      }, 0);
      setTransacoes(listaTransacoes);
      setSaldo(novoSaldo);
    };

    historicoTransacoes();
  }, [user]);

  const registrar = async (
    TipoTransacao: TipoTransacao,
    valor: number,
    Descricao: string,
    categoria: Categorias,
  ) => {
    if (!user) {
      setTransacoes([]);
      setSaldo(0);
      return;
    }

    if (TipoTransacao === "despesa") {
      setSaldo(saldo - valor);
    } else {
      setSaldo(saldo + valor);
    }

    const docRef = await addDoc(collection(db, "transacao"), {
      TipoTransacao: TipoTransacao,
      valor: valor,
      Descricao: Descricao,
      categoria: categoria,
      userID: user.uid,
    });

    setTransacoes((prev) => [
      ...prev,
      { id: docRef.id, TipoTransacao, valor, Descricao: Descricao, categoria },
    ]);
  };

  const [modal, setModal] = useState<boolean>(false);
  const toggleModal = () => {
    setModal(!modal);
  };

  const Deletetrasacao = async (id: string) => {
    const transacaoAlvo = transacoes.find((item) => item.id === id);
    if (!transacaoAlvo) return;
    
    const docRef = doc(db, "transacao", id);

    await deleteDoc(docRef);
    setTransacoes((prev) => prev.filter((item) => item.id !== id));

    setSaldo((prev) =>
      transacaoAlvo.TipoTransacao === "despesa"
        ? prev + transacaoAlvo.valor
        : prev - transacaoAlvo.valor,
    );
  };

  return (
    <FinanceContex.Provider
      value={{
        registrar,
        toggleModal,
        Deletetrasacao,
        saldo,
        transacoes,
        modal,
      }}
    >
      {children}
    </FinanceContex.Provider>
  );
};
