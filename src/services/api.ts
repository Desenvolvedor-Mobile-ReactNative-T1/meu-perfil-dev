import axios from "axios";

// IPv4 desta máquina na Ethernet. Celular e computador na mesma rede.
// Se não conectar, troque pelo IP que aparecer em ipconfig.
export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "locahost:3000",
});

let tokenAtual: string | null = null;

export function definirToken(token: string | null) {
  tokenAtual = token;
}

api.interceptors.request.use((config) => {
  if (tokenAtual) {
    config.headers.Authorization = `Bearer ${tokenAtual}`;
  }

  return config;
});
