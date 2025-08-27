import { createRouter, createWebHistory } from 'vue-router'

import Homeview from '../views/HomeView.vue'
import RegisterView from '@/views/RegisterView.vue'
import LoginView from '../views/auth/LoginView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Homeview,
    meta: {
      title: 'TaskFlow - Collaborative Task Management',
      requiresAuth: false,
    },
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: {
      title: 'Login - TaskFlow',
      requiresAuth: false,
      redirectIfAuthenticated: true,
    },
  },
  {
    path: '/register',
    name: 'Register',
    component: RegisterView,
    meta: {
      title: 'Register - TaskFlow',
      requiresAuth: false,
      redirectIfAuthenticated: true,
    },
  },

  // Protected routes (require authentication)
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: {
      title: 'Dashboard - TaskFlow',
      requiresAuth: true,
    },
  },
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('../views/ProjectsView.vue'),
    meta: {
      title: 'Projects - TaskFlow',
      requiresAuth: true,
    },
  },
  {
    path: '/projects/:id',
    name: 'ProjectDetail',
    component: () => import('../views/ProjectDetailView.vue'),
    meta: {
      title: 'Project Details - TaskFlow',
      requiresAuth: true,
    },
    props: true, // Pass route params as props
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/ProfileView.vue'),
    meta: {
      title: 'Profile - TaskFlow',
      requiresAuth: true,
    },
  },

  // 404 catch-all route
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFoundView,
    meta: {
      title: '404 - Page Not Found',
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savePosition) {
    if (savePosition) {
      return savePosition
    } else {
      return { top: 0 }
    }
  },
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Taskflow'
  next()
})

// router.beforeEach((to, from, next) => {
//   const isAuthenticated = checkAuthStatus() // Will implement later

//   if (to.meta.requiresAuth && !isAuthenticated) {
//     next('/login')
//   } else if (to.meta.redirectIfAuthenticated && isAuthenticated) {
//     next('/dashboard')
//   } else {
//     next()
//   }
// })

export default router
