<template>
  <div class="restaurant-card" @click="$emit('select', restaurant.id)">
    <div class="restaurant-card__body">
      <h2 class="restaurant-card__name">{{ restaurant.name }}</h2>
      <p class="restaurant-card__meta">{{ restaurant.cuisineType }} · {{ restaurant.address }}</p>
      <p class="restaurant-card__description">{{ restaurant.description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { components } from '@/types/openapi.d.ts'

// Le type Restaurant vient du fichier généré depuis le backend
type Restaurant = components['schemas']['Restaurant']

// Ce composant reçoit un restaurant en prop et émet un événement quand on clique dessus
// Il ne fait AUCUN appel HTTP — c'est la vue ou le store qui s'en charge
defineProps<{
  restaurant: Restaurant
}>()

defineEmits<{
  (e: 'select', id: string): void
}>()
</script>

<style scoped>
.restaurant-card {
  background-color: white;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  cursor: pointer;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.2s;
}

.restaurant-card:hover {
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
}

.restaurant-card__name {
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 4px 0;
  color: #1a1a1a;
}

.restaurant-card__meta {
  font-size: 0.85rem;
  color: #666;
  margin: 0 0 6px 0;
}

.restaurant-card__description {
  font-size: 0.85rem;
  color: #888;
  margin: 0;
  /* Tronque la description à 2 lignes si elle est trop longue */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
