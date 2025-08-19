import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  faixa: {
    backgroundColor: "#F2582E",
  },
  texto: {
    color: "#fcc29bff",
  },
});

export default function Layout() {
  return (
    <Stack screenOptions={{ headerStyle: styles.faixa, headerTitleStyle: styles.texto }}>
      <Stack.Screen name="index" options={{ title: "Lista de Lanches" }} />
      <Stack.Screen name="detalhes" options={{ title: "Detalhes do Lanche" }} />
    </Stack>
  );
}
