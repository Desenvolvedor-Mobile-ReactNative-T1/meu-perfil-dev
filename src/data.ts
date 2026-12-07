import type { Habilidade } from "./utils/habilidades";

const dados: {
  id: number;
  name: string;
  detalhe: string;
  nivel: Habilidade["nivel"];
}[] = [
  { id: 1, name: "React Native", detalhe: "Testeee", nivel: "Avançado" },
  { id: 2, name: "Ui / UX", detalhe: "Testeee", nivel: "Básico" },
  { id: 3, name: "React Native", detalhe: "Testeee", nivel: "Avançado" },
  { id: 4, name: "Ui / UX", detalhe: "Testeee", nivel: "Básico" },
  { id: 5, name: "React Native", detalhe: "Testeee", nivel: "Avançado" },
  { id: 6, name: "Ui / UX", detalhe: "Testeee", nivel: "Básico" },
];

export default dados;
