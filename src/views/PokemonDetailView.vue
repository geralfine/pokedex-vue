<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { usePokemonStore } from '../stores/pokemonStore'

const route = useRoute()
const router = useRouter()
const pokemonStore = usePokemonStore()

onMounted(() => {
  pokemonStore.fetchPokemonDetail(route.params.name)
})
</script>

<template>
  <div class="container">
    <div class="card">
      <button @click="router.push('/')">Volver</button>

      <p v-if="pokemonStore.loading">Cargando...</p>
      <p v-if="pokemonStore.error">{{ pokemonStore.error }}</p>

      <div v-if="pokemonStore.pokemon">
        <h1>{{ pokemonStore.pokemon.name }}</h1>

        <img
          :src="pokemonStore.pokemon.sprites.front_default"
          :alt="pokemonStore.pokemon.name"
        />

        <p><strong>ID:</strong> {{ pokemonStore.pokemon.id }}</p>
        <p><strong>Altura:</strong> {{ pokemonStore.pokemon.height }}</p>
        <p><strong>Peso:</strong> {{ pokemonStore.pokemon.weight }}</p>

        <h3>Tipos</h3>
        <ul>
          <li v-for="type in pokemonStore.pokemon.types" :key="type.slot">
            {{ type.type.name }}
          </li>
        </ul>

        <h3>Habilidades</h3>
        <ul>
          <li
            v-for="ability in pokemonStore.pokemon.abilities"
            :key="ability.ability.name"
          >
            {{ ability.ability.name }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea, #764ba2);
  font-family: 'Segoe UI', sans-serif;
}

.card {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  width: 400px;
  text-align: center;
}

button {
  margin-bottom: 1rem;
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  background: #667eea;
  color: white;
  cursor: pointer;
}
</style>