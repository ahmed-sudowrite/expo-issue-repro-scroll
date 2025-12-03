import { Text, View } from "@/components/Themed";
import { FlatList, StyleSheet } from "react-native";

export default function TabOneScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        inverted
        data={Array.from({ length: 100 }).map((_, i) => i)}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => <Text style={{ fontSize: 24 }}>{item}</Text>}
        style={{ width: "100%" }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
});
