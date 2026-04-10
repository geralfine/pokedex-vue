import { defineStore } from 'pinia'
import { pokemonService } from '../services/pokemonService'

export const usePokemonStore = defineStore('pokemon', {
  state: () => ({
    pokemons: [],
    pokemon: null,
    page: 1,
    loading: false,
    error: ''
  }),

  actions: {
    async cargarPokemons() {
      try {
        this.loading = true
        this.error = ''

        const response = await pokemonService.getPokemons(this.page)
        this.pokemons = response
      } catch (error) {
        this.error = 'Error al cargar los pokémon'
      } finally {
        this.loading = false
      }
    },

    async siguientePagina() {
      this.page += 1
      await this.cargarPokemons()
    },

    async anteriorPagina() {
      if (this.page > 1) {
        this.page -= 1
        await this.cargarPokemons()
      }
    },

    async fetchPokemonDetail(name) {
      try {
        this.loading = true
        this.error = ''
        this.pokemon = null

        const response = await pokemonService.getPokemonDetail(name)
        this.pokemon = response
      } catch (error) {
        this.error = 'Error al cargar el detalle del pokémon'
      } finally {
        this.loading = false
      }
    }
  }
})