export type Habilidade = {
  id: number;
  nome: string;
  nivel: "Básico" | "Avançado";
};

export type FiltroNivel = "Todos" | Habilidade["nivel"];

export function filtrarHabilidades(
  lista: Habilidade[],
  busca: string,
  nivel: FiltroNivel,
  favoritos: number[] = [],
) {
  const texto = busca.trim().toLowerCase();

  return lista
    .filter((habilidade) => nivel === "Todos" || habilidade.nivel === nivel)
    .filter((habilidade) => habilidade.nome.toLowerCase().includes(texto))
    .sort((a, b) => {
      const aFavorita = favoritos.includes(a.id);
      const bFavorita = favoritos.includes(b.id);

      if (aFavorita === bFavorita) {
        return 0;
      }

      return aFavorita ? -1 : 1;
    });
}
