<template>
  <div class="step-modal">
    <h2 class="step-modal__title">Сфера деятельности</h2>

    <form @submit.prevent="submit" class="step-form">
      <div class="step-form__field">
        <label class="step-form__label">Выберите сферу</label>
        <select
          v-model="field"
          class="step-form__input"
          required
        >
          <option disabled value="">Выберите вариант</option>
          <option value="it">IT / разработка</option>
          <option value="education">Образование</option>
          <option value="finance">Финансы</option>
          <option value="marketing">Маркетинг</option>
          <option value="industry">Промышленность</option>
          <option value="other">Другое</option>
        </select>
      </div>

      <p v-if="error" class="step-form__error">
        {{ error }}
      </p>

      <button type="submit" class="step-form__submit">
        Завершить
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue'

const emit = defineEmits(['finish'])

const field = ref('')
const error = ref('')

const submit = () => {
  error.value = ''

  if (!field.value) {
    error.value = 'Выберите сферу деятельности'
    return
  }

  emit('finish', field.value)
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

.step-form__field {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.step-form__label {
  font-size: 13px;
  color: #4b5563;
}

.step-form__input {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  font-size: 14px;
  outline: none;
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
</style>
