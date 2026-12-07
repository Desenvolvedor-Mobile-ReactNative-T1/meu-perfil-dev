import axios from "axios";

// O endereço fica no .env. Trocar o IP lá e reiniciar o Expo.
export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "http://localhost:3000",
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
