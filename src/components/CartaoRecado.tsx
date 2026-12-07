import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { BotaoAcao } from "./BotaoAcao";

export type RecadoCard = {
  nome: string;
  tipo: string;
  mensagem: string;
  pendente?: boolean;
};

type CartaoRecadoProps = {
  recado: RecadoCard;
  onRemover?: () => void;
};

export function CartaoRecado({ recado, onRemover }: CartaoRecadoProps) {
  const progresso = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progresso, {
      toValue: 1,
      duration: 450,
      useNativeDriver: true,
    }).start();
  }, [progresso]);

  const subir = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: [28, 0],
  });

  const aparecer = progresso.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <Animated.View
      style={[
        styles.cartao,
        {
          opacity: aparecer,
          transform: [{ translateY: subir }],
        },
      ]}
    >
      <View style={styles.texto}>
        <Text style={styles.titulo}>
          {recado.nome} · {recado.tipo}
        </Text>
        <Text style={styles.mensagem}>{recado.mensagem}</Text>
        {recado.pendente ? <Text>⏳ aguardando envio</Text> : null}
      </View>
      {onRemover ? (
        <BotaoAcao onPress={onRemover}>
          <Text>✕</Text>
        </BotaoAcao>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e4eadf",
    backgroundColor: "#f7faf4",
  },
  texto: {
    flex: 1,
    gap: 4,
  },
  titulo: {
    color: "#1a2332",
    fontSize: 15,
    fontWeight: "700",
  },
  mensagem: {
    color: "#3a3a3a",
    fontSize: 15,
  },
});
