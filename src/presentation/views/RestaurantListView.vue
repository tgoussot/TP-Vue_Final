<template>
  <div class="page">
    <header class="page__header">
      <h1 class="page__title">Accueil</h1>
    </header>

    <main class="page__content">
      <h2 class="section-title">Restaurants</h2>

      <p v-if="store.isLoading">Chargement…</p>

      <p v-else-if="store.errorMessage" class="error-message">
        {{ store.errorMessage }}
      </p>

      <div v-else>
        <RestaurantCard
          v-for="restaurant in store.restaurants"
          :key="restaurant.id"
          :restaurant="restaurant"
          @select="allerVersDetail"
        />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useRestaurantsStore } from '@/stores/restaurants'
import RestaurantCard from '@/presentation/components/RestaurantCard.vue'

const router = useRouter()
const store = useRestaurantsStore()

onMounted(() => {
  store.fetchRestaurants()
})

function allerVersDetail(restaurantId: string) {
  router.push({ name: 'restaurant-detail', params: { id: restaurantId } })
}
</script>

<style scoped>
.page {
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page__header {
  background-color: #2563eb;
  padding: 20px 16px;
}

.page__title {
  color: white;
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
  text-align: center;
}

.page__content {
  padding: 16px;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 16px 0;
  color: #1a1a1a;
}

.error-message {
  color: #dc2626;
  font-size: 0.9rem;
}
</style>
