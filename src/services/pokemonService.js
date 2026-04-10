import axios from 'axios'

export const pokemonService = {
  async getPokemons(page) {
    const offset = (page - 1) * 10

    const response = await axios.get(
      `https://pokeapi.co/api/v2/pokemon?limit=10&offset=${offset}`
    )

    return response.data.results.map((pokemon) => {
      const parts = pokemon.url.split('/').filter(Boolean)
      const id = parts[parts.length - 1]

      return {
        id,
        name: pokemon.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`
      }
    })
  },

  async getPokemonDetail(name) {
    const response = await axios.get(
      `https://pokeapi.co/api/v2/pokemon/${name}`
    )

    return response.data
  }
}