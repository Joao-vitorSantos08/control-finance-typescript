import {
  createContext,
  useState,
  type ReactNode,
  useContext,
  useEffect,
} from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { auth } from "../service/firebaseConnection";
import { useNavigate } from "react-router-dom";

type AuthContextType = {
  user: User | null;
  loading: boolean;
  registerUser: (
    name: string,
    email: string,
    password: string,
  ) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const registerUser = async (
    name: string,
    email: string,
    password: string,
  ) => {
    try {
      const credencial = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      await updateProfile(credencial.user, { displayName: name });
      setUser(credencial.user);
      navigate("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        alert("Erro: " + error.message);
      }
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const res = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      setUser(res.user);
      navigate("/dashboard");
    } catch (error) {
      if (error instanceof Error) {
        alert("Erro: " + error.message);
      }
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, registerUser, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useRegister = () => {
  const contexto = useContext(AuthContext);
  if (!contexto) {
    throw new Error(
      "useRegister deve ser usado dentro de um AuthContextProvider",
    );
  }
  return contexto;
};
