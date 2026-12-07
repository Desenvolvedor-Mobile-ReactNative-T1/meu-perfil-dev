import { StyleSheet, Text, View } from "react-native";
import { BotaoAcao } from "./BotaoAcao";

type HabilidadeProps = {
  nome: string;
  nivel: string;
  favorita?: boolean;
  onPress?: () => void;
};

export function Habilidade({
  nome,
  nivel,
  favorita = false,
  onPress,
}: HabilidadeProps) {
  return (
    <BotaoAcao
      onPress={onPress}
      style={[styles.card, favorita && styles.cardFavorita]}
    >
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{nome.slice(0, 1)}</Text>
      </View>
      <View style={styles.info}>
        {favorita ? <Text>⭐</Text> : null}
        <Text style={styles.name}>{nome}</Text>
        <Text style={styles.level}>{nivel}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </BotaoAcao>
  );
}

const styles = StyleSheet.create({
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
