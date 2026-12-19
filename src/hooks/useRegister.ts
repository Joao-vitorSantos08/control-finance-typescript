import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

export const useRegister = () => {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error(
      "useRegister deve ser usado dentro de um AuthContextProvider",
    );
  }
  return contexto;
};
