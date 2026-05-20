import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { components } from '@/types/openapi.d.ts'

type Restaurant = components['schemas']['Restaurant']
const API_BASE = import.meta.env.VITE_API_BASE_URL

export const useRestaurantsStore = defineStore('restaurants', () => {
  const restaurants = ref<Restaurant[]>([])
  const isLoading = ref(false)
  const errorMessage = ref<string | null>(null)

  async function fetchRestaurants() {
    isLoading.value = true
    errorMessage.value = null

    try {
      const response = await fetch(`${API_BASE}/restaurants`)

      if (!response.ok) {
        const error = await response.json()
        errorMessage.value = error.message
        return
      }

      restaurants.value = await response.json()
    } catch (e) {
      errorMessage.value = 'Impossible de contacter le serveur. Vérifiez que le backend est démarré.'
    } finally {
      isLoading.value = false
    }
  }

  return {
    restaurants,
    isLoading,
    errorMessage,
    fetchRestaurants,
  }
})
