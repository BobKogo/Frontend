<template>
  <div class="step-modal">
    <h2 class="step-modal__title">Ваш возраст</h2>

    <form @submit.prevent="submit" class="step-form onboarding-age">
      <label class="step-form__label">
        Укажите возраст:
        <span class="onboarding-age__value">{{ age }} лет</span>
      </label>

      <div class="onboarding-age__row">
        <span class="onboarding-age__mark">0</span>
        <input
          v-model.number="age"
          type="range"
          min="0"
          max="100"
          class="onboarding-age__slider"
        />
        <span class="onboarding-age__mark">100</span>
      </div>

      <p v-if="error" class="step-form__error">
        {{ error }}
      </p>

      <button type="submit" class="step-form__submit">
        Далее
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref,defineEmits } from 'vue'

const emit = defineEmits(['next'])

const age = ref<number>(25)
const error = ref('')

const submit = () => {
  error.value = ''

  if (age.value < 0 || age.value > 100) {
    error.value = 'Укажите возраст от 0 до 100'
    return
  }

  emit('next', age.value)
}
</script>

<style scoped lang="scss">
.step-modal {
  width: 100%;
  max-width: 380px;
  background-color: #ffffff;
  border-radius: 12px;
  padding: 24px 24px 16px;
  box-shadow:
    0 10px 15px rgba(0, 0, 0, 0.12),
    0 4px 6px rgba(0, 0, 0, 0.08);
  box-sizing: border-box;
}

.step-modal__title {
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
  color: #111827;
}

.step-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step-form__label {
  font-size: 13px;
  color: #4b5563;
}

.step-form__error {
  margin: 2px 0 0;
  font-size: 12px;
  color: #dc2626;
}

.step-form__submit {
  margin-top: 8px;
  width: 100%;
  padding: 9px 0;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.onboarding-age__value {
  margin-left: 4px;
  font-weight: 500;
  color: #111827;
}

.onboarding-age__row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.onboarding-age__mark {
  font-size: 11px;
  color: #9ca3af;
  width: 18px;
  text-align: center;
}

/* range slider */
.onboarding-age__slider {
  flex: 1;
  -webkit-appearance: none;
  appearance: none;
  height: 6px;
  border-radius: 999px;
  background-color: #e5e7eb;
  outline: none;
  cursor: pointer;
}

.onboarding-age__slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: #2563eb;
  border: 2px solid #ffffff;
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.4);
  margin-top: -6px;
}

.onboarding-age__slider::-webkit-slider-runnable-track {
  height: 6px;
  border-radius: 999px;
  background-color: #e5e7eb;
}

.onboarding-age__slider::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: #2563eb;
  border: 2px solid #ffffff;
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.4);
}

.onboarding-age__slider::-moz-range-track {
  height: 6px;
  border-radius: 999px;
  background-color: #e5e7eb;
}
</style>
