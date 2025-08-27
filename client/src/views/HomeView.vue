<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <!-- Hero Section -->
    <div class="container mx-auto px-4 py-16">
      <div class="text-center">
        <h1 class="text-5xl font-bold text-gray-900 mb-6">
          Welcome to <span class="text-taskflow-primary">TaskFlow</span>
        </h1>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Streamline your team's productivity with our collaborative task management platform.
        </p>

        <!-- CTA Buttons -->
        <div class="space-x-4">
          <BaseButton variant="primary">
            <router-link to="/register"> Get Started Free </router-link>
          </BaseButton>
          <BaseButton variant="outline">
            <router-link to="/login"> Sign In </router-link>
          </BaseButton>
        </div>
      </div>
      <div class="p-4 mt-5 space-y-4">
        <!-- <div class="lg:flex lg:gap-4">
          <BaseInput class="lg:flex-3" type="email" placeholder="enter your email here" />
          <BaseButton
            class="lg:flex-1"
            variant="outline"
            :full-width="true"
            @click="showModal = true"
            >Cancel Subscription</BaseButton
          >
        </div> -->
        <div>
          <BaseModal :show="showModal" @close="showModal = false"
            ><p>Are you sure you want to cancel the subscription?</p>
            <template #footer>
              <div class="flex justify-end space-x-3">
                <BaseButton variant="outline" @click="showModal = false"> Cancel </BaseButton>
                <BaseButton variant="secondary" @click="handleDelete"> Delete </BaseButton>
              </div>
            </template></BaseModal
          >
          <BaseCard>
            <template #header>
              <div class="flex items-center justify-between">
                <h3 class="text-lg font-semibold">Project Alpha</h3>
                <span class="text-sm text-gray-500">In Progress</span>
              </div>
            </template>

            <p class="text-gray-600">Project description and details...</p>

            <template #footer>
              <div class="flex justify-between items-center">
                <span class="text-sm text-gray-500">Due: March 15</span>
                <BaseButton size="sm">View Details</BaseButton>
              </div>
            </template>
          </BaseCard>
          <BaseCard clickable hover @click="$router.push('/dashboard')">
            <div class="flex items-center space-x-4">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span class="text-blue-600 text-xl">📋</span>
              </div>
              <div>
                <h3 class="font-semibold">Website Redesign</h3>
                <p class="text-sm text-gray-500">8 tasks • 3 team members</p>
              </div>
            </div>
          </BaseCard>
        </div>
      </div>

      <!-- Features Preview -->
      <div class="mt-16 grid md:grid-cols-3 gap-8">
        <div class="text-center p-6 bg-white rounded-lg shadow-md">
          <div
            class="w-12 h-12 bg-taskflow-primary rounded-lg mx-auto mb-4 flex items-center justify-center"
          >
            <span class="text-white text-xl">📋</span>
          </div>
          <h3 class="text-lg font-semibold mb-2">Project Management</h3>
          <p class="text-gray-600">Organize tasks into projects with customizable workflows</p>
        </div>

        <div class="text-center p-6 bg-white rounded-lg shadow-md">
          <!-- <div
            class="w-12 h-12 bg-taskflow-primary rounded-lg mx-auto mb-4 flex items-center justify-center"
          >
            <span class="text-white text-xl">👥</span>
          </div> -->
          <h3 class="text-lg font-semibold mb-2">Team Collaboration</h3>
          <p class="text-gray-600">Work together seamlessly with real-time updates</p>
        </div>

        <div class="text-center p-6 bg-white rounded-lg shadow-md">
          <!-- <div
            class="w-12 h-12 bg-taskflow-primary rounded-lg mx-auto mb-4 flex items-center justify-center"
          >
            <span class="text-white text-xl">📊</span>
          </div> -->
          <h3 class="text-lg font-semibold mb-2">Progress Tracking</h3>
          <p class="text-gray-600">Monitor project progress with intuitive dashboards</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import BaseButton from '../../components/base/BaseButton.vue'
// import BaseInput from '../../components/base/BaseInput.vue'
import BaseModal from '../../components/base/BaseModal.vue'
import BaseCard from '../../components/base/BaseCard.vue'

const showModal = ref(false)
</script>
