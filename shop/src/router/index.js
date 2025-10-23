import { createRouter, createWebHistory } from 'vue-router'

import Authorization from '../Views/authorizationView.vue'
import MainWindow from '../Views/mainWindowView.vue'
import Obuv from '../Views/obuvView.vue'
import PageSaleItem from '../Views/pageSaleItemView.vue'
import Profile from '../Views/profileView.vue'

const routes = [
  {
    path: '/aut',
    name: 'Authorization',
    component: Authorization
  },
  {
    path: '/main',// сделано
    name: 'MainWindow',
    component: MainWindow
  },
  {
    path: '/obuv', //сделано
    name: 'Obuv',
    component: Obuv
  },
  {
    path: '/pageSale',//сделано
    name: 'PageSaleItem',
    component: PageSaleItem
  },
  {
    path: '/profile', //сделано
    name: 'Profile',
    component: Profile
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router