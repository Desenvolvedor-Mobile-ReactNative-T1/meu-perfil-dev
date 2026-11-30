import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { headerOptions } from "../styles/header";
import { ComponentProps } from "react";
import { FavoritosProvider } from "../context/FavoritosContext";
import { AuthProvider, useAuth } from "../context/AuthContext";

type StackOptions = ComponentProps<typeof Stack.Screen>["options"];

function Rotas() {
  const { usuario } = useAuth();

  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="habilidade/[id]"
        options={{
          title: "Habilidade",
          ...(headerOptions as StackOptions),
        }}
      />
      <Stack.Screen
        name="camera"
        options={{
          presentation: "modal",
          title: "Câmera",
          ...(headerOptions as StackOptions),
        }}
      />
      <Stack.Screen
        name="mapa"
        options={{
          title: "Onde me encontrar",
          ...(headerOptions as StackOptions),
        }}
      />
      <Stack.Protected guard={!usuario}>
        <Stack.Screen
          name="login"
          options={{
            presentation: "modal",
            title: "Entrar",
            ...(headerOptions as StackOptions),
          }}
        />
      </Stack.Protected>
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen
          name="painel"
          options={{
            title: "Minha área",
            ...(headerOptions as StackOptions),
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <FavoritosProvider>
          <Rotas />
        </FavoritosProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
