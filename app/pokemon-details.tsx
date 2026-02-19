import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PokemonDetails() {
  const { param } = useLocalSearchParams();
  const router = useRouter();

  // Safely parse the pokemon data
  let pokemon: any = null;
  try {
    pokemon = param ? JSON.parse(param as string) : null;
  } catch (e) {
    console.error("Failed to parse pokemon data", e);
  }

  const [name, setName] = useState("");
  const [isToggled, setIsToggled] = useState(false);

  if (!pokemon) {
    return (
      <View style={styles.center}>
        <Text>No Pokemon data found.</Text>
      </View>
    );
  }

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

      {/* Text */}
      <Text style={styles.title}>React Native Components Library</Text>

      <View style={styles.card}>
        <Image
          source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }}
          style={styles.logo}
        />

        {/* Text */}
        <Text style={styles.title}>Welcome to React Native</Text>

        {/* TextInput */}
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          onChangeText={setName}
        />

        {/* Interaction */}
        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: isToggled ? "black" : "#5bb2afff" },
          ]}
          onPress={() => {
            setIsToggled(!isToggled);
            router.push("/users");
          }}
        >
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
        <View style={{ flexDirection: "row" }}>
          <Text>{name}</Text>
          <View style={{ flex: 1 }} />
          <TouchableOpacity
            onPress={() => {
              alert(`Hello, ${name}!`);
            }}
          >
            <Ionicons
              name="information-circle-outline"
              size={24}
              color="gray"
            />
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 30,
    alignItems: "center",
    gap: 12,
  },
  logo: { width: 75, height: 75 },
  title: { fontSize: 20, fontWeight: "bold", marginTop: 40 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    height: 48,
    width: "100%",
    padding: 8,
  },
  button: {
    backgroundColor: "#5bb2afff",
    padding: 12,
    borderRadius: 16,
    width: "100%",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
    fontSize: 20,
  },
});
