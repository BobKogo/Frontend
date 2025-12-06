<script lang="ts">
import { defineComponent, ref } from 'vue'

type IncomeKey = 'salary' | 'other'
type ExpenseKey =
  | 'loan'
  | 'cafe'
  | 'subs'
  | 'people'
  | 'market'
  | 'taxi'
  | 'transport'
  | 'sport'

export default defineComponent({
  name: 'DetailsSidebar',
  props: {
    mode: {
      type: String as () => 'income' | 'expenses',
      required: true
    }
  },
  emits: ['income-click', 'expense-click', 'add-income', 'add-expense'],
  setup(props, { emit }) {
    const showIncomeForm = ref(false)
    const showExpenseForm = ref(false)

    const incomeAmount = ref<number | null>(null)
    const incomeCategory = ref<IncomeKey>('salary')

    const expenseAmount = ref<number | null>(null)
    const expenseCategory = ref<ExpenseKey>('loan')

    const handleIncomeClick = (key: IncomeKey) => emit('income-click', key)
    const handleExpenseClick = (key: ExpenseKey) => emit('expense-click', key)

    const submitIncome = () => {
      emit('add-income', {
        amount: incomeAmount.value,
        category: incomeCategory.value
      })
    }

    const submitExpense = () => {
      emit('add-expense', {
        amount: expenseAmount.value,
        category: expenseCategory.value
      })
    }

    return {
      props,
      showIncomeForm,
      showExpenseForm,
      incomeAmount,
      incomeCategory,
      expenseAmount,
      expenseCategory,
      handleIncomeClick,
      handleExpenseClick,
      submitIncome,
      submitExpense
    }
  }
})
</script>

<template>
  <div class="details">
    <!-- Доходы -->
    <template v-if="props.mode === 'income'">
      <button
        class="chip chip--button chip--salary"
        type="button"
        @click="handleIncomeClick('salary')"
      >
        <span class="chip__dot chip__dot--salary"></span>
        <span class="chip__label">Зарплата</span>
        <span class="chip__value">80 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--income-other"
        type="button"
        @click="handleIncomeClick('other')"
      >
        <span class="chip__dot chip__dot--income-other"></span>
        <span class="chip__label">Другое</span>
        <span class="chip__value">20 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--add"
        type="button"
        @click="showIncomeForm = !showIncomeForm"
      >
        <span class="chip__plus">+</span>
        <span class="chip__label">Добавить доход</span>
      </button>

      <div v-if="showIncomeForm" class="add-form">
        <input
          v-model.number="incomeAmount"
          type="number"
          min="0"
          class="add-form__input"
          placeholder="Сумма, ₽"
        />

        <select v-model="incomeCategory" class="add-form__select">
          <option value="salary">Зарплата</option>
          <option value="other">Другое</option>
        </select>

        <button
          type="button"
          class="add-form__submit"
          @click="submitIncome"
        >
          Добавить
        </button>
      </div>
    </template>

    <!-- Расходы -->
    <template v-else>
      <button
        class="chip chip--button chip--loan"
        type="button"
        @click="handleExpenseClick('loan')"
      >
        <span class="chip__dot chip__dot--loan"></span>
        <span class="chip__label">Выплаты по кредитам</span>
        <span class="chip__value">12 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--cafe"
        type="button"
        @click="handleExpenseClick('cafe')"
      >
        <span class="chip__dot chip__dot--cafe"></span>
        <span class="chip__label">Кафе и рестораны</span>
        <span class="chip__value">8 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--subs"
        type="button"
        @click="handleExpenseClick('subs')"
      >
        <span class="chip__dot chip__dot--subs"></span>
        <span class="chip__label">Подписки</span>
        <span class="chip__value">3 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--people"
        type="button"
        @click="handleExpenseClick('people')"
      >
        <span class="chip__dot chip__dot--people"></span>
        <span class="chip__label">Переводы людям</span>
        <span class="chip__value">6 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--market"
        type="button"
        @click="handleExpenseClick('market')"
      >
        <span class="chip__dot chip__dot--market"></span>
        <span class="chip__label">Супермаркеты</span>
        <span class="chip__value">15 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--taxi"
        type="button"
        @click="handleExpenseClick('taxi')"
      >
        <span class="chip__dot chip__dot--taxi"></span>
        <span class="chip__label">Такси и каршеринг</span>
        <span class="chip__value">4 000 ₽</span>
      </button>

      <button
        class="chip chip--button chip--transport"
        type="button"
        @click="handleExpenseClick('transport')"
      >
        <span class="chip__dot chip__dot--transport"></span>
        <span class="chip__label">Транспорт</span>
        <span class="chip__value">2 500 ₽</span>
      </button>

      <button
        class="chip chip--button chip--sport"
        type="button"
        @click="handleExpenseClick('sport')"
      >
        <span class="chip__dot chip__dot--sport"></span>
        <span class="chip__label">Спорт и фитнес</span>
        <span class="chip__value">3 500 ₽</span>
      </button>

      <button
        class="chip chip--button chip--add"
        type="button"
        @click="showExpenseForm = !showExpenseForm"
      >
        <span class="chip__plus">+</span>
        <span class="chip__label">Добавить расход</span>
      </button>

      <div v-if="showExpenseForm" class="add-form">
        <input
          v-model.number="expenseAmount"
          type="number"
          min="0"
          class="add-form__input"
          placeholder="Сумма, ₽"
        />

        <select v-model="expenseCategory" class="add-form__select">
          <option value="loan">Выплаты по кредитам</option>
          <option value="cafe">Кафе и рестораны</option>
          <option value="subs">Подписки</option>
          <option value="people">Переводы людям</option>
          <option value="market">Супермаркеты</option>
          <option value="taxi">Такси и каршеринг</option>
          <option value="transport">Транспорт</option>
          <option value="sport">Спорт и фитнес</option>
        </select>

        <button
          type="button"
          class="add-form__submit"
          @click="submitExpense"
        >
          Добавить
        </button>
      </div>
    </template>
  </div>
</template>

<style scoped lang="scss">
/* твои стили .details, .chip, .add-form из прошлого файла */
</style>
