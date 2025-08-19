import { router, useLocalSearchParams } from "expo-router";
import { Button, FlatList, Image, StyleSheet, Text, View } from "react-native";
import { lanches } from "../assets/mockups/lanches";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#eee6ccff",
    padding: 10
  },
  img: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginVertical: 10
  },
  titulo: {
    fontWeight: "bold",
    fontSize: 24,
    color: "#630",
    marginVertical: 10
  },
  ingrediente: {
    backgroundColor: "#F2582E",
    padding: 8,
    marginVertical: 4,
    borderRadius: 8
  }
});

export default function Detalhes() {

  const { id } = useLocalSearchParams();
  const index = lanches.findIndex((l) => l.id === Number(id));
  const lanche = lanches[index];

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{lanche.nome}</Text>
      <Image source={{ uri: lanche.imagem }} style={styles.img} />
      <Text style={{ fontSize: 20, fontWeight: "500" }}>Ingredientes:</Text>

      <FlatList
        data={lanche.ingredientes}
        renderItem={({ item }) => (
          <Text style={styles.ingrediente}>{item}</Text>
        )}
      />

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
