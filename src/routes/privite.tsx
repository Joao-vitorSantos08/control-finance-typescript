import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useRegister } from "../contexts/AuthContext";

const Private = ({ children }: { children: ReactNode }) => {
  const { user, loading} = useRegister();
  if (loading) {
    return <div className="text-4xl text-center font-bold pt-6">Carregando...</div>;
  }
  if (!user) {
    return <Navigate to="/" />;
  }

  return children;
};

export default Private;