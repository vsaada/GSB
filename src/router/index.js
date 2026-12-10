import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import AccueilView from '../views/AccueilView.vue'

const routes = [
  {
    path: '/',
    name: 'login',
    component: LoginView
  },
  {
    path: '/accueil',
    name: 'accueil',
    component: AccueilView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router