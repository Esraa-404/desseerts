// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/pages/Home.vue'
import ConfirmOrder from '@/components/modal/ConfirmOrder.vue'
import NotFound from "@/components/pages/NotFound.vue";

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/confirm', name: 'ConfirmOrder', component: ConfirmOrder },
    { path: "/:pathMatch(.*)*", name: "NotFound", component: NotFound }

]

const router = createRouter({
    history: createWebHistory('/desseerts/'),
    routes
})

export default router
