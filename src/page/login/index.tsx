import { useState,  } from "react";
import { Link } from "react-router-dom";
import { useRegister } from "../../hooks/useRegister";

const Login = () => {
  const { login } = useRegister();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    await login(email, password);
  };

  return (
    <section>
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full bg-white text-gray-950 rounded-lg shadow-lg md:mt-0 sm:max-w-md xl:p-0 ">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-2xl text-center font-bold ">Entrar</h1>
            <p className="text-gray-400 text-center font-semibold">
              Acesse suas finanças com tranquilidade
            </p>
            <form onSubmit={handleLogin} className="space-y-4 md:space-y-6 ">
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-900 "
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="@ seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2 bg-[#F2F3FF] shadow-sm rounded-lg "
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-gray-900 "
                >
                  Senha
                </label>
                <input
                  type="password"
                  name="password"
                  id="password"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 bg-[#F2F3FF] shadow-sm rounded-lg "
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full  bg-emerald-700 text-white font-semibold p-4 rounded-lg cursor-pointer"
              >
                Entrar
              </button>
              <p className="text-center text-[18px]  text-gray-600">
                Não tem conta?{" "}
                <Link className=" font-bold text-emerald-700" to="/register">
                  Cadastre-se
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;