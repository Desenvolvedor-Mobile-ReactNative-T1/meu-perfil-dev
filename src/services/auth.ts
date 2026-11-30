import { api } from "./api";
import { Sessao } from "./sessao";

// services/auth.ts
export async function entrar(email: string, senha: string): Promise<Sessao> {
  const resposta = await api.get<any[]>("/usuarios", { params: { email } });

  const encontrado = resposta.data[0];

  if (!encontrado || encontrado.senha !== senha) {
    throw new Error("E-mail ou senha incorretos");
  }

  const { senha: _, ...usuario } = encontrado;
  const token = `token-falso-${usuario.id}-${Date.now()}`;
  return { usuario, token };
}
