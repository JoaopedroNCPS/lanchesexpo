import { router } from "expo-router";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { lanches } from "../assets/mockups/lanches";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#eee6ccff",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 6,
    padding: 12,
    backgroundColor: "#F2582E",
    borderRadius: 8,
    width: "95%",
  },
  titulo: {
    fontWeight: "bold",
    fontSize: 18,
    color: "#630"
  },
  img: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10
  }
});

export default function Index() {

  function abrirDetalhes(id: number) {
    router.push(`/detalhes?id=${id}`);
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={lanches}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => abrirDetalhes(item.id)}>
            <Image source={{ uri: item.imagem }} style={styles.img} />
            <View style={{ flex: 1 }}>
              <Text style={styles.titulo}>{item.nome}</Text>
              {item.preco &&
                <Text>Preço: R$ {item.preco.toFixed(2)}</Text>
              }
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
