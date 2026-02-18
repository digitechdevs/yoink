import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function PokemonDetails() {
  const { param } = useLocalSearchParams();
  const pokemon = JSON.parse(param as string);
  console.log(pokemon);

  return (
    <ScrollView
      contentContainerStyle={{
        gap: 12,
        padding: 12,
      }}
    >
      <Text>{pokemon.name}</Text>
      <View style={{ flexDirection: "row" }}>
        <Image
          source={{ uri: pokemon.image }}
          style={{ width: 100, height: 100 }}
        />
        <Image
          source={{ uri: pokemon.imageFront }}
          style={{ width: 100, height: 100 }}
        />
        <Image
          source={{ uri: pokemon.imageBack }}
          style={{ width: 100, height: 100 }}
        />
      </View>
      <Text>{pokemon.types.map((type: any) => type.type.name).join(", ")}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
