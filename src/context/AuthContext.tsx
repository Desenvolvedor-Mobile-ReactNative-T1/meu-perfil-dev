import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { entrar as entrarNaApi } from "../services/auth";
import { apagarSessao, guardarSessao, lerSessao } from "../services/sessao";
import { definirToken } from "../services/api";

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  papel: "dono" | "visitante";
};

type AuthContextType = {
  usuario: Usuario | null;
  ehDono: boolean;
  entrar: (email: string, senha: string) => void;
  sair: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  async function entrar(email: string, senha: string) {
    const sessao = await entrarNaApi(email, senha);
    await guardarSessao(sessao);
    definirToken(sessao.token);
    setUsuario(sessao.usuario);
  }

  async function carregar() {
    const sessao = await lerSessao();

    if (!sessao) {
      return;
    }

    definirToken(sessao.token);
    setUsuario(sessao.usuario);
  }

  useEffect(() => {
    carregar();
  }, []);

  const sair = async () => {
    await apagarSessao();
    definirToken(null);
    setUsuario(null);
  };

  const ehDono = usuario?.papel === "dono";

  return (
    <AuthContext.Provider value={{ usuario, ehDono, entrar, sair }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);

  if (!contexto) {
    throw new Error("useAuth precisa estar dentro do AuthProvider");
  }

  return contexto;
}
