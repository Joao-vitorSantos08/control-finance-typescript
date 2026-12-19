import { useContext } from "react";
import { FinanceContex } from "../contexts/FinanceContext";

export const useFinance = () => {
  const contexto = useContext(FinanceContex);

  if (!contexto)
    throw new Error(
      "useFinance precisa estar dentro de um FinanceContexProvider",
    );

  return contexto;
};
