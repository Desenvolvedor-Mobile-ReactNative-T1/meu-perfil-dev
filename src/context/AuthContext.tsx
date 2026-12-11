import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { entrar as entrarNaApi } from "../services/auth";
import { definirToken } from "../services/api";
import { pedirDigital, validarBiometria } from "../services/biometria";
import type { ResultadoDigital } from "../services/biometria";
import {
  apagarSessao,
  guardarSessao,
  guardarSessaoDaDigital,
  lerSessao,
  lerSessaoDaDigital,
} from "../services/sessao";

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
  digitalAtiva: boolean;
  entrarComDigital: () => Promise<ResultadoDigital>;
};

const SEM_DIGITAL_ATIVA = "Entre com a senha uma vez.";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [digitalAtiva, setDigitalAtiva] = useState(false);

  async function entrar(email: string, senha: string) {
    const sessao = await entrarNaApi(email, senha);
    await guardarSessao(sessao);
    definirToken(sessao.token);

    const copia = await lerSessaoDaDigital();

    if (!copia && (await validarBiometria())) {
      const digital = await pedirDigital(
        "Confirme sua digital para os próximos acessos",
      );

      if (digital.ok) {
        await guardarSessaoDaDigital(sessao);
        setDigitalAtiva(true);
      }
    }

    setUsuario(sessao.usuario);
  }

  async function carregar() {
    const sessao = await lerSessao();

    if (sessao) {
      definirToken(sessao.token);
      setUsuario(sessao.usuario);
    }

    const sessaoDaDigital = await lerSessaoDaDigital();
    setDigitalAtiva(sessaoDaDigital !== null);
  }

  useEffect(() => {
    carregar();
  }, []);

  async function sair() {
    await apagarSessao();
    definirToken(null);
    setUsuario(null);
  }

  async function entrarComDigital(): Promise<ResultadoDigital> {
    const sessao = await lerSessaoDaDigital();

    if (!sessao) {
      return { ok: false, motivo: SEM_DIGITAL_ATIVA };
    }

    const digital = await pedirDigital("Entrar no Meu Perfil Dev");

    if (!digital.ok) {
      return digital;
    }

    await guardarSessao(sessao);
    definirToken(sessao.token);
    setUsuario(sessao.usuario);
    return { ok: true };
  }

  const ehDono = usuario?.papel === "dono";

  return (
    <AuthContext.Provider
      value={{
        usuario,
        ehDono,
        entrar,
        sair,
        digitalAtiva,
        entrarComDigital,
      }}
    >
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
