import {createRouter, createWebHashHistory} from 'vue-router'
import createRouteGuards from './createRouteGuard';

import HomeView from '@/views/HomeView.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('@/views/NotFoundView.vue')
    }
]

const router = createRouter(
    {
        history: createWebHashHistory(),
        routes: routes,
        linkActiveClass: 'router-active'
    }
)

createRouteGuards(router);

export default router