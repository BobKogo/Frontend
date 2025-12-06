<template>
  <div class="step-modal">
    <h2 class="step-modal__title">
      {{ mode === 'login' ? 'Вход' : 'Регистрация' }}
    </h2>

    <form @submit.prevent="onSubmit" class="step-form">
      <div class="step-form__field">
        <label class="step-form__label">Логин</label>
        <input
          v-model="username"
          type="text"
          class="step-form__input"
          required
        />
      </div>

      <div class="step-form__field">
        <label class="step-form__label">Пароль</label>
        <input
          v-model="password"
          type="password"
          class="step-form__input"
          required
        />
      </div>

      <div
        v-if="mode === 'register'"
        class="step-form__field"
      >
        <label class="step-form__label">Повторите пароль</label>
        <input
          v-model="passwordRepeat"
          type="password"
          class="step-form__input"
          required
        />
      </div>

      <p v-if="error" class="step-form__error">
        {{ error }}
      </p>

      <button
        type="submit"
        class="step-form__submit"
      >
        {{ mode === 'login' ? 'Войти' : 'Зарегистрироваться' }}
      </button>

      <div class="step-switch">
        <template v-if="mode === 'login'">
          <span class="step-switch__text">Нет аккаунта?</span>
          <button
            type="button"
            class="step-switch__link"
            @click="switchMode('register')"
          >
            Зарегистрируйтесь
          </button>
        </template>

        <template v-else>
          <span class="step-switch__text">Уже есть аккаунт?</span>
          <button
            type="button"
            class="step-switch__link"
            @click="switchMode('login')"
          >
            Войдите
          </button>
        </template>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, defineEmits } from 'vue'

const emit = defineEmits(['login', 'register-success'])

const mode = ref<'login' | 'register'>('login')
const username = ref('')
const password = ref('')
const passwordRepeat = ref('')
const error = ref('')

const switchMode = (nextMode: 'login' | 'register') => {
  mode.value = nextMode
  username.value = ''
  password.value = ''
  passwordRepeat.value = ''
  error.value = ''
}

const onSubmit = () => {
  error.value = ''

  if (!username.value || !password.value) {
    error.value = 'Заполните все поля'
    return
  }

  // проверки пароля
  if (password.value.length < 6) {
    error.value = 'Пароль должен быть не меньше 6 символов'
    return
  }

  if (!/\d/.test(password.value)) {
    error.value = 'Пароль должен содержать хотя бы одну цифру'
    return
  }

  if (mode.value === 'register') {
    if (password.value !== passwordRepeat.value) {
      error.value = 'Пароли не совпадают'
      return
    }

    emit('register-success', {
      username: username.value,
      password: password.value
    })
    return
  }

  emit('login', {
    username: username.value,
    password: password.value
  })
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
  transition: border-color 0.15s ease, box-shadow 0.15s ease;

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.2);
  }
}

.step-form__error {
  margin: 2px 0 0;
  font-size: 12px;
  color: #dc2626;
}

.step-form__submit {
  margin-top: 4px;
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

.step-switch {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 13px;
}

.step-switch__text {
  color: #6b7280;
}

.step-switch__link {
  margin-left: 4px;
  padding: 0;
  border: none;
  background: none;
  color: #2563eb;
  font-size: 13px;
  cursor: pointer;

  &:hover {
    color: #1d4ed8;
    text-decoration: underline;
  }
}
</style>
