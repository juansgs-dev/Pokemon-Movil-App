import { Pokemon } from "../../domain/entities/pokemon";

export class PokemonApi {
  private baseUrl = "https://pokeapi.co/api/v2/pokemon";

  async fetchPokemons(page: number, limit: number): Promise<Pokemon[]> {
    const offset = (page - 1) * limit;
    const response = await fetch(`${this.baseUrl}?limit=${limit}&offset=${offset}`);
    const data = await response.json();

    return data.results.map((item: any, index: number) => ({
      id: offset + index + 1,
      name: item.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${offset + index + 1}.png`,
      price: Math.floor(Math.random() * 100) + 1, // precio simulado
    }));
  }
}