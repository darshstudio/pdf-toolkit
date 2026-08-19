import { createRouter, createWebHashHistory } from 'vue-router'

import home from './pages/index.vue'

const routes = [{ path: '/', name: 'index_route', component: home }]

const router = createRouter({
  history: createWebHashHistory(),
  routes: routes
})

export default router
