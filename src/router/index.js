import HomeView from '@/views/HomeView.vue'
import TransactionForm from '@/views/TransactionForm.vue'
import TransactionList from '@/views/TransactionList.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/transaction-list',
      name: 'transaction-list',
      component: TransactionList,
    },
    {
      path: '/transaction-form',
      name: 'transaction-form',
      component: TransactionForm,
    },
    {
      path: '/transaction-edit/:id',
      name: 'transaction-edit',
      component: TransactionForm,
    },
  ],
})

export default router
