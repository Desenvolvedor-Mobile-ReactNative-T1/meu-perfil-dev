import { router } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { BotaoAcao } from "../../components/BotaoAcao";
import dados from "../../data";
import { useFavoritos } from "../../context/FavoritosContext";
import {
  filtrarHabilidades,
  type FiltroNivel,
  type Habilidade,
} from "../../utils/habilidades";

const filtros: FiltroNivel[] = ["Todos", "Básico", "Avançado"];

const habilidades: Habilidade[] = dados.map((item) => ({
  id: item.id,
  nome: item.name,
  nivel: item.nivel,
}));

type HabilidadeProps = {
  nome: string;
  detalhe: string;
  favorito?: boolean;
  onPress: () => void;
};

function Habilidade({ nome, detalhe, favorito, onPress }: HabilidadeProps) {
  return (
    <BotaoAcao
      onPress={onPress}
      style={[styles.card, favorito && styles.cardFavorita]}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{nome.slice(0, 1)}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name}>
          {favorito ? "★ " : ""}
          {nome}
        </Text>
        <Text style={styles.level}>{detalhe}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </BotaoAcao>
  );
}

export default function Habilidades() {
  const { favoritos, isFavorite } = useFavoritos();
  const [busca, setBusca] = useState("");
  const [nivel, setNivel] = useState<FiltroNivel>("Todos");
  const lista = filtrarHabilidades(habilidades, busca, nivel, favoritos);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.subtitle}>
        Toque em uma habilidade para abrir o detalhe por cima das abas.
      </Text>

      <TextInput
        value={busca}
        onChangeText={setBusca}
        placeholder="Buscar habilidade"
        placeholderTextColor="#7aa0b5"
        style={styles.busca}
      />

      <View style={styles.filtros}>
        {filtros.map((filtro) => (
          <BotaoAcao
            key={filtro}
            onPress={() => setNivel(filtro)}
            style={[styles.filtro, nivel === filtro && styles.filtroAtivo]}
          >
            <Text
              style={[
                styles.filtroTexto,
                nivel === filtro && styles.filtroTextoAtivo,
              ]}
            >
              {filtro}
            </Text>
          </BotaoAcao>
        ))}
      </View>

      {lista.length === 0 ? (
        <Text style={styles.vazio}>Nenhuma habilidade encontrada.</Text>
      ) : (
        lista.map((skill) => (
          <Habilidade
            key={skill.id}
            nome={skill.nome}
            detalhe={skill.nivel}
            favorito={isFavorite(skill.id)}
            onPress={() => router.push(`/habilidade/${skill.id}`)}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#e7f3fb",
  },
  content: {
    padding: 24,
    gap: 12,
  },
  subtitle: {
    marginBottom: 4,
    color: "#3d6d86",
    fontSize: 15,
    lineHeight: 22,
  },
  busca: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: "#ffffff",
    color: "#1a2332",
    fontSize: 16,
  },
  filtros: {
    flexDirection: "row",
    gap: 8,
  },
  filtro: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#ffffff",
  },
  filtroAtivo: {
    backgroundColor: "#0b7ec2",
  },
  filtroTexto: {
    color: "#0b5f96",
    fontSize: 14,
    fontWeight: "700",
  },
  filtroTextoAtivo: {
    color: "#ffffff",
  },
  vazio: {
    color: "#3d6d86",
    fontSize: 15,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "#ffffff",
  },
  cardFavorita: {
    backgroundColor: "#d8f5df",
  },
  badge: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "#c5e8ff",
  },
  badgeText: {
    color: "#0b5f96",
    fontSize: 20,
    fontWeight: "700",
  },
  info: {
    flex: 1,
  },
  name: {
    color: "#1a2332",
    fontSize: 17,
    fontWeight: "700",
  },
  level: {
    marginTop: 2,
    color: "#3d6d86",
    fontSize: 14,
  },
  chevron: {
    color: "#0b7ec2",
    fontSize: 28,
    fontWeight: "600",
  },
});
