import * as SecureStore from "expo-secure-store";

const CHAVE = "meuperfildev_sessao";

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  papel: "dono" | "visitante";
};

export type Sessao = {
  usuario: Usuario;
  token: string;
};

export async function guardarSessao(sessao: Sessao) {
  await SecureStore.setItemAsync(CHAVE, JSON.stringify(sessao));
}

export async function lerSessao() {
  const texto = await SecureStore.getItemAsync(CHAVE);

  if (!texto) {
    return null;
  }

  return JSON.parse(texto) as Sessao;
}

export async function apagarSessao() {
  await SecureStore.deleteItemAsync(CHAVE);
}
