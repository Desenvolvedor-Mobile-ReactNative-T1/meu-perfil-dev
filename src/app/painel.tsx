import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { BotaoAcao } from "../components/BotaoAcao";
import { useAuth } from "../context/AuthContext";

export default function Painel() {
  const { usuario, sair } = useAuth();

  if (!usuario) {
    return null;
  }

  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>Olá, {usuario.nome}! 👋</Text>
      <Text style={styles.email}>{usuario.email}</Text>
      <Text style={styles.papel}>
        {usuario.papel === "dono"
          ? "👑 Você é o DONO: pode apagar recados"
          : "Você é visitante: pode ler e escrever, mas não apagar."}
      </Text>
      <BotaoAcao style={styles.mural} onPress={() => router.push("/recados")}>
        <Text style={styles.muralTexto}>💬 IR PARA O MURAL</Text>
      </BotaoAcao>
      <BotaoAcao style={styles.sair} onPress={() => sair()}>
        <Text style={styles.sairTexto}>SAIR</Text>
      </BotaoAcao>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    padding: 24,
    backgroundColor: "#ffffff",
    gap: 12,
  },
  titulo: {
    color: "#1a2332",
    fontSize: 28,
    fontWeight: "700",
  },
  email: {
    color: "#3d6d86",
    fontSize: 16,
  },
  papel: {
    color: "#1a2332",
    fontSize: 16,
    lineHeight: 24,
    backgroundColor: "#e5f6ea",
    borderRadius: 12,
    padding: 14,
  },
  mural: {
    marginTop: 12,
    alignItems: "center",
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: "#1a2332",
  },
  muralTexto: {
    color: "#ffffff",
    fontWeight: "700",
  },
  sair: {
    alignItems: "center",
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: "#d64545",
  },
  sairTexto: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
