import { Pokemon } from "../entities/pokemon";
import { PokemonRepository } from "../../data/repositories/PokemonRepository";

export class GetPokemons {
  constructor(private repository: PokemonRepository) {}

  async execute(page: number, limit: number): Promise<Pokemon[]> {
    return this.repository.getPokemons(page, limit);
  }
}
