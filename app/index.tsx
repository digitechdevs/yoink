import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import Pokemon from "./interfaces/pokemon";

export default function Index() {
  const [pokemons, setPokemon] = useState<Pokemon[]>([]);

  useEffect(() => {
    console.log("Go Yoink!");
    fetchPokemon();
  }, []);

  async function fetchPokemon() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=10",
      );
      const data = await response.json();

      // Fetch detailed info
      const detailedPokemon = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const data = await res.json();
          return {
            name: data.name,
            image: data.sprites.front_default,
            imageFront: data.sprites.front_shiny,
            imageBack: data.sprites.back_shiny,
            types: data.types,
          };
        }),
      );
      setPokemon(detailedPokemon);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        gap: 12,
        padding: 12,
      }}
    >
      {pokemons.map((pokemon, i) => (
        <Link
          key={i}
          href={{
            pathname: "/pokemon-details",
            params: {
              param: JSON.stringify(pokemon),
            },
          }}
          // asChild
          style={{
            padding: 12,
            // @ts-ignore
            backgroundColor: colorByType[pokemon.types[0].type.name],
            borderRadius: 20,
            alignItems: "center",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              alignItems: "center",
              display: "flex",
              justifyContent: "center",
            }}
          >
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
            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.types}>
              {pokemon.types.map((type: any) => type.type.name).join(", ")}
            </Text>
          </View>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 24,
    fontWeight: "bold",
    textTransform: "capitalize",
  },
  types: {
    fontSize: 16,
    fontWeight: "500",
    color: "black",
    textTransform: "capitalize",
  },
});

const colorByType = {
  fire: "#e79f92ff",
  water: "#79a2d6ff",
  grass: "#9fd18bff",
  electric: "#FFCC33",
  ice: "#66CCEE",
  fighting: "#BB5544",
  poison: "#AA5599",
  ground: "#DDBB55",
  flying: "#8899FF",
  psychic: "#FF5599",
  bug: "#cfd987ff",
  rock: "#BBAA66",
  ghost: "#6666BB",
  dragon: "#7766EE",
  steel: "#AAAABB",
  fairy: "#EE99AC",
};
