import PokemonTypes from "./pokemon_types";

interface Pokemon {
  name: string;
  image: string;
  imageFront: string;
  imageBack: string;
  types: PokemonTypes[];
}

export default Pokemon;
