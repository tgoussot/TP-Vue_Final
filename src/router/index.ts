import { createRouter, createWebHistory } from 'vue-router'
import RestaurantListView from '@/presentation/views/RestaurantListView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'restaurants',
      component: RestaurantListView,
    },
    {
      path: '/restaurants/:id',
      name: 'restaurant-detail',
      component: () => import('@/presentation/views/RestaurantDetailView.vue'),
    },
    {
      path: '/restaurants/:id/reserve',
      name: 'reservation-form',
      component: () => import('@/presentation/views/ReservationFormView.vue'),
    },
    {
      path: '/reservation',
      name: 'token',
      component: () => import('@/presentation/views/TokenView.vue'),
    },
  ],
})

export default router
