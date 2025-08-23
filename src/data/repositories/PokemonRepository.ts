import { Pokemon } from "../../domain/entities/pokemon";
import { PokemonApi } from "../datasources/PokemonApi";

export class PokemonRepository {
  constructor(private api: PokemonApi) {}

  async getPokemons(page: number, limit: number): Promise<Pokemon[]> {
    return this.api.fetchPokemons(page, limit);
  }
}