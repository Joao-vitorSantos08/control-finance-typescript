import { Link } from "react-router-dom";
import { useRegister } from "../../hooks/useRegister";
import { useState } from "react";

const Register = () => {
  const {registerUser} = useRegister();
  const [nome, setNome] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const register = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    registerUser(nome, email, password)
  }

  return (
    <section>
      <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
        <div className="w-full bg-white text-gray-950 rounded-lg shadow-lg md:mt-0 sm:max-w-md xl:p-0 ">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-2xl text-center font-bold ">Criar conta</h1>
            <p className="text-gray-400 text-center font-semibold">
              Controle seus gastos em um só lugar
            </p>
            <form onSubmit={register} className="space-y-4 md:space-y-6 ">
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-900 "
                >
                  Seu nome
                </label>
                <input
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full p-2 bg-[#F2F3FF] shadow-sm rounded-lg"
                  placeholder="Seu nome"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="block mb-2 text-sm font-medium text-gray-900 "
                >
                  Seu e-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="emai@gmail.com"
                  className="w-full p-2 bg-[#F2F3FF] shadow-sm rounded-lg "
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="confirm-password"
                  className="block mb-2 text-sm font-medium text-gray-900 "
                >
                  senha
                </label>
                <input
                  type="confirm-password"
                  name="confirm-password"
                  placeholder="••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-2 bg-[#F2F3FF] shadow-sm rounded-lg "
                  required
                />
              </div>
              <p className="text-sm text-gray-400">Mínimo de 6 caracteres</p>
              <button
                type="submit"
                className="w-full  bg-emerald-700 text-white font-semibold p-4 rounded-lg cursor-pointer"
              >
                Criar conta
              </button>
              <p className="text-center text-[18px]  text-gray-600">
                Já tem uma conta? <Link className=" font-bold text-emerald-700" to="/">Entrar</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
