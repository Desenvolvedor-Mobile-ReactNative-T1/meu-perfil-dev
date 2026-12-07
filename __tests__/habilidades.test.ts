import {
  contarPorNivel,
  filtrarHabilidades,
  type Habilidade,
} from "../src/utils/habilidades";

const habilidades: Habilidade[] = [
  { id: 1, nome: "JavaScript", nivel: "Básico" },
  { id: 2, nome: "React Native", nivel: "Avançado" },
  { id: 3, nome: "HTML", nivel: "Básico" },
];

describe("filtrarHabilidades", () => {
  test("Todos devolve a lista inteira", () => {
    expect(filtrarHabilidades(habilidades, "", "Todos")).toEqual(habilidades);
  });

  test("por nível fica só o Básico", () => {
    expect(filtrarHabilidades(habilidades, "", "Básico")).toEqual([
      habilidades[0],
      habilidades[2],
    ]);
  });

  test("por nível fica só o Avançado", () => {
    expect(filtrarHabilidades(habilidades, "", "Avançado")).toEqual([
      habilidades[1],
    ]);
  });

  test("busca sem maiúscula acha o nome", () => {
    expect(filtrarHabilidades(habilidades, "script", "Todos")).toEqual([
      habilidades[0],
    ]);
  });

  test("busca com espaço nas pontas", () => {
    expect(filtrarHabilidades(habilidades, "  javascript  ", "Todos")).toEqual([
      habilidades[0],
    ]);
  });

  test("nada encontrado devolve uma lista vazia", () => {
    expect(filtrarHabilidades(habilidades, "php", "Todos")).toEqual([]);
  });

  test("favoritas ficam primeiro", () => {
    const lista = filtrarHabilidades(habilidades, "", "Todos", [2]);

    expect(lista.map((habilidade) => habilidade.id)).toEqual([2, 1, 3]);
  });
});

const porNivel: Habilidade[] = [
  { id: 1, nome: "HTML", nivel: "Básico" },
  { id: 2, nome: "CSS", nivel: "Intermediário" },
  { id: 3, nome: "React Native", nivel: "Avançado" },
  { id: 4, nome: "TypeScript", nivel: "Avançado" },
];

describe("contarPorNivel", () => {
  test("conta quantas há em cada nível", () => {
    expect(contarPorNivel(porNivel)).toEqual({
      Básico: 1,
      Intermediário: 1,
      Avançado: 2,
    });
  });

  test("lista vazia: zero em todos", () => {
    expect(contarPorNivel([])).toEqual({
      Básico: 0,
      Intermediário: 0,
      Avançado: 0,
    });
  });
});
