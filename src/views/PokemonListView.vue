<script setup>
import { onMounted } from 'vue'
import { usePokemonStore } from '../stores/pokemonStore'
import PokemonCard from '../components/PokemonCard.vue'

const pokemonStore = usePokemonStore()

onMounted(() => {
  pokemonStore.cargarPokemons()
})
</script>

<template>
  <div class="container">
    <h1>Pokédex</h1>
    <p class="page">Página: {{ pokemonStore.page }}</p>

    <p v-if="pokemonStore.loading" class="message">Cargando...</p>
    <p v-if="pokemonStore.error" class="message">{{ pokemonStore.error }}</p>

    <div class="grid">
      <PokemonCard
        v-for="pokemon in pokemonStore.pokemons"
        :key="pokemon.id"
        :pokemon="pokemon"
      />
    </div>

    <div class="buttons">
      <button @click="pokemonStore.anteriorPagina">Anterior</button>
      <button @click="pokemonStore.siguientePagina">Siguiente</button>
    </div>
  </div>
</template>

<style scoped>
.container {
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
  font-family: 'Segoe UI', sans-serif;
}

h1 {
  text-align: center;
  color: white;
  margin-bottom: 0.5rem;
}

.page {
  text-align: center;
  color: white;
  margin-bottom: 2rem;
}

.message {
  text-align: center;
  color: white;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
}

.buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 2rem;
}

button {
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  background: white;
  color: #667eea;
  cursor: pointer;
  font-weight: bold;
}
</style>