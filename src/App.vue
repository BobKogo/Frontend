<script setup lang="ts">
import { ref } from 'vue'
import OnboardingWizard from './components/OnboardingWizard.vue'
import MainDashboard from './components/MainDashboard.vue'

const showWizard = ref(true)

const handleLogin = (data: { username: string; password: string }) => {
  console.log('login', data)
}

const handleRegister = (data: { username: string; password: string }) => {
  console.log('register', data)
}

const handleOnboardingComplete = (data: {
  age: number | null
  income: number | null
  field: string
}) => {
  console.log('onboarding complete', data)
}
</script>

<template>
  <div class="app-root">
    <OnboardingWizard
      v-model="showWizard"
      @login="handleLogin"
      @register="handleRegister"
      @onboarding-complete="handleOnboardingComplete"
    />
    <MainDashboard />
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
}
</style>
