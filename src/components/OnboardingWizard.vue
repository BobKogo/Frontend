<template>
  <teleport to="body">
    <div v-if="modelValue" class="wizard-backdrop">
      <AuthModalStep
        v-if="step === 1"
        @login="onLogin"
        @register-success="onRegisterSuccess"
      />

      <AgeStep
        v-else-if="step === 2"
        @next="onAgeNext"
      />

      <IncomeStep
        v-else-if="step === 3"
        @next="onIncomeNext"
      />

      <FieldStep
        v-else-if="step === 4"
        @finish="onFieldFinish"
      />
    </div>
  </teleport>
</template>

<script setup lang="ts">
import { ref, watch, defineEmits, defineProps } from 'vue'
import AuthModalStep from './steps/AuthModalStep.vue'
import AgeStep from './steps/AgeStep.vue'
import IncomeStep from './steps/IncomeStep.vue'
import FieldStep from './steps/FieldStep.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false }
})

const emit = defineEmits([
  'update:modelValue',
  'login',
  'register',
  'onboarding-complete'
])

const step = ref(1)

const age = ref<number | null>(null)
const income = ref<number | null>(null)
const field = ref('')

const goToStep = (n: number) => {
  step.value = n
}

const close = () => {
  emit('update:modelValue', false)
}

const onLogin = (payload: { username: string; password: string }) => {
  emit('login', payload)
  close()
}

const onRegisterSuccess = (payload: { username: string; password: string }) => {
  emit('register', payload)
  goToStep(2)
}

const onAgeNext = (value: number) => {
  age.value = value
  goToStep(3)
}

const onIncomeNext = (value: number) => {
  income.value = value
  goToStep(4)
}

const onFieldFinish = (value: string) => {
  field.value = value
  emit('onboarding-complete', {
    age: age.value,
    income: income.value,
    field: field.value
  })
  close()
  step.value = 1
  age.value = null
  income.value = null
  field.value = ''
}

watch(
  () => props.modelValue,
  (val) => {
    if (!val) {
      step.value = 1
      age.value = null
      income.value = null
      field.value = ''
    }
  }
)
</script>

<style scoped lang="scss">
.wizard-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}
</style>
