import { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { BotaoAcao } from "../components/BotaoAcao";
import { useAuth } from "../context/AuthContext";
import { validarBiometria } from "../services/biometria";
import { router } from "expo-router";

export default function Login() {
  const { entrar, digitalAtiva, entrarComDigital } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [celularTemDigital, setCelularTemDigital] = useState(false);

  const mostrarBotaoDaDigital = digitalAtiva && celularTemDigital;

  useEffect(() => {
    async function verDigital() {
      const tem = await validarBiometria();
      setCelularTemDigital(tem);
    }

    verDigital();
  }, []);

  async function enviar() {
    try {
      setErro("");
      await entrar(email.trim(), senha);
    } catch {
      setErro("E-mail ou Senha Incorretos");
    }
  }

  async function fazerLoginComDigital() {
    setErro("");
    const resultado = await entrarComDigital();
    if (!resultado.ok) {
      setErro(resultado.motivo);
      return;
    }
    router.replace("/painel");
  }

  return (
    <View style={styles.tela}>
      <Text style={styles.titulo}>🔐 Entrar</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="E-mail"
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        value={senha}
        onChangeText={setSenha}
        placeholder="Senha"
        secureTextEntry
      />
      {erro ? <Text style={styles.erro}>{erro}</Text> : null}
      <BotaoAcao style={styles.botao} onPress={enviar}>
        <Text style={styles.botaoTexto}>ENTRAR</Text>
      </BotaoAcao>
      {mostrarBotaoDaDigital ? (
        <BotaoAcao style={styles.botao} onPress={fazerLoginComDigital}>
          <Text style={styles.botaoTexto}>Entrar com a digital</Text>
        </BotaoAcao>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#ffffff",
    gap: 12,
  },
  titulo: {
    color: "#1a2332",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#c5d0dc",
    borderRadius: 12,
    padding: 14,
  },
  erro: {
    color: "#c0392b",
  },
  botao: {
    alignItems: "center",
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: "#1c8ff5",
  },
  botaoTexto: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
