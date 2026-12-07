import { StyleSheet, Text, View } from "react-native";
import { contarPorNivel, type Habilidade } from "../utils/habilidades";

type EstatisticaProps = {
  rotulo: string;
  valor: number;
};

function Estatistica({ rotulo, valor }: EstatisticaProps) {
  return (
    <View style={styles.item}>
      <Text style={styles.valor}>{valor}</Text>
      <Text style={styles.rotulo}>{rotulo}</Text>
    </View>
  );
}

export function MeusNiveis({ habilidades }: { habilidades: Habilidade[] }) {
  const niveis = contarPorNivel(habilidades);

  return (
    <View>
      <Text style={styles.titulo}>📊 Meus níveis</Text>
      <View style={styles.linha}>
        <Estatistica rotulo="avançadas" valor={niveis.Avançado} />
        <Estatistica rotulo="intermediárias" valor={niveis.Intermediário} />
        <Estatistica rotulo="básicas" valor={niveis.Básico} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  titulo: {
    color: "#1a2332",
    fontSize: 18,
    fontWeight: "700",
  },
  linha: {
    flexDirection: "row",
    marginTop: 12,
    gap: 12,
  },
  item: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: "#e7f3fb",
  },
  valor: {
    color: "#1a2332",
    fontSize: 22,
    fontWeight: "700",
  },
  rotulo: {
    marginTop: 2,
    color: "#3d6d86",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },
});
