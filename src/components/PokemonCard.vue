<script setup>
defineProps({
  pokemon: Object
})
</script>

<template>
  <router-link :to="'/pokemon/' + pokemon.name" class="card-link">
    <div class="card">
      <img :src="pokemon.image" :alt="pokemon.name" class="pokemon-image" />
      <h3>#{{ pokemon.id }} {{ pokemon.name }}</h3>
    </div>
  </router-link>
</template>

<style scoped>
.card-link {
  text-decoration: none;
  color: inherit;
}

.card {
  background: white;
  padding: 1rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
  transition: 0.2s;
}

.card:hover {
  transform: translateY(-3px);
}

.pokemon-image {
  width: 120px;
  height: 120px;
  object-fit: contain;
  margin-bottom: 10px;
}
</style>