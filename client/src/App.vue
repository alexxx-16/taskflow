<template>
  <div class="minh-screen bg-gray-50">
    <AppHeader @toggle-sidebar="toggle" />
    <div class="flex relative">
      <AppSidebar :is-open="openSidebar" @close="closeSidebar" />
      <main class="flex-1 transition-all duration-300 ease-initial">
        <div>
          <RouterView v-slot="{ Component }">
            <Transition name="fade">
              <component :is="Component" />
            </Transition>
          </RouterView>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import AppHeader from '../components/layout/AppHeader.vue'
import AppSidebar from '../components/layout/AppSidebar.vue'
import useToggle from '../composables/useToggle'

// Sidebar state management
// const sidebarOpen = ref(false)

const { state: openSidebar, toggle, setFalse: closeSidebar } = useToggle()

// const toggleSidebar = () => {
//   sidebarOpen.value = !sidebarOpen.value
// }

// const closeSidebar = () => {
//   sidebarOpen.value = false
// }

// Close sidebar on large screens automatically
const handleResize = () => {
  if (window.innerWidth >= 1024) {
    closeSidebar()
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease-in;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
