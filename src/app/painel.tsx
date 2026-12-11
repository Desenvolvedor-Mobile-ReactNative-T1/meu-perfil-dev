import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { BotaoAcao } from "../components/BotaoAcao";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { pedirDigital, validarBiometria } from "../services/biometria";

export default function Painel() {
  const { usuario, sair } = useAuth();
  const [digitalDisponivel, setDigitalDisponivel] = useState(false);
  const [aviso, setAviso] = useState("");

  useEffect(() => {
    async function verDigital() {
      const tem = await validarBiometria();
      setDigitalDisponivel(tem);
    }

    verDigital();
  }, []);

  async function testarDigital() {
    const resultado = await pedirDigital("Testar a digital");
    setAviso(resultado.ok ? "✅ Era você!" : `❌ ${resultado.motivo}`);
  }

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
      <View style={styles.seguranca}>
        <Text style={styles.tituloSecao}>🔒 Segurança</Text>
        <Text style={styles.textoSeguranca}>
          {digitalDisponivel
            ? "👆 Este celular pode usar a digital"
            : "🚫 Sem digital neste aparelho"}
        </Text>
        <BotaoAcao style={styles.testar} onPress={testarDigital}>
          <Text style={styles.testarTexto}>Testar a digital</Text>
        </BotaoAcao>
        {aviso ? <Text style={styles.aviso}>{aviso}</Text> : null}
      </View>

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
  seguranca: {
    gap: 8,
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#e7f3fb",
  },
  tituloSecao: {
    color: "#1a2332",
    fontSize: 18,
    fontWeight: "700",
  },
  textoSeguranca: {
    color: "#1a2332",
    fontSize: 16,
  },
  testar: {
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: "#1a2332",
  },
  testarTexto: {
    color: "#ffffff",
    fontWeight: "700",
  },
  aviso: {
    color: "#1a2332",
    fontSize: 16,
  },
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
