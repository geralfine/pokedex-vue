import { createRouter, createWebHashHistory } from 'vue-router'
import PokemonListView from '../views/PokemonListView.vue'
import PokemonDetailView from '../views/PokemonDetailView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'pokemon-list',
      component: PokemonListView
    },
    {
      path: '/pokemon/:name',
      name: 'pokemon-detail',
      component: PokemonDetailView
    }
  ]
})

export default router