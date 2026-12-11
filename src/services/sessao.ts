import * as SecureStore from "expo-secure-store";

const CHAVE_DA_SESSAO = "meuperfildev_sessao";
const CHAVE_DA_DIGITAL = "meuperfildev_digital";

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

async function salvarNoCofre(chave: string, sessao: Sessao) {
  await SecureStore.setItemAsync(chave, JSON.stringify(sessao));
}

async function lerDoCofre(chave: string) {
  const texto = await SecureStore.getItemAsync(chave);

  if (!texto) {
    return null;
  }

  return JSON.parse(texto) as Sessao;
}

async function apagarDoCofre(chave: string) {
  await SecureStore.deleteItemAsync(chave);
}

export function guardarSessao(sessao: Sessao) {
  return salvarNoCofre(CHAVE_DA_SESSAO, sessao);
}

export function lerSessao() {
  return lerDoCofre(CHAVE_DA_SESSAO);
}

export function apagarSessao() {
  return apagarDoCofre(CHAVE_DA_SESSAO);
}

export function guardarSessaoDaDigital(sessao: Sessao) {
  return salvarNoCofre(CHAVE_DA_DIGITAL, sessao);
}

export function lerSessaoDaDigital() {
  return lerDoCofre(CHAVE_DA_DIGITAL);
}
