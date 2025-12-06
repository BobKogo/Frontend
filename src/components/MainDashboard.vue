<script setup lang="ts">
import { ref, computed } from 'vue'
import IncomeChart from './IncomeChart.vue'
import ExpensesChart from './ExpensesChart.vue'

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

type HistoryItem = {
  id: number
  date: string   // "дд.мм.гггг"
  title: string
  amount: number
  type: 'income' | 'expense'
}

// суммы категорий
const incomeCategories = ref<Record<IncomeKey, number>>({
  salary: 80000,
  other: 20000
})

const expenseCategories = ref<Record<ExpenseKey, number>>({
  loan: 12000,
  cafe: 8000,
  subs: 3000,
  people: 6000,
  market: 15000,
  taxi: 4000,
  transport: 2500,
  sport: 3500
})

// история операций (стартовые данные)
const historyItems = ref<HistoryItem[]>([
  { id: 1, date: '01.12.2025', title: 'Перевод другу', amount: -1500, type: 'expense' },
  { id: 2, date: '02.12.2025', title: 'Кафе', amount: -750, type: 'expense' },
  { id: 3, date: '03.12.2025', title: 'Зарплата', amount: 40000, type: 'income' },
  { id: 4, date: '04.12.2025', title: 'Подписка', amount: -399, type: 'expense' },
  { id: 5, date: '05.12.2025', title: 'Супермаркет', amount: -3200, type: 'expense' }
])

// календарь / период для фильтрации
const todayISO = new Date().toISOString().slice(0, 10) // "yyyy-mm-dd"

const dateFrom = ref<string>('2025-12-01')
const dateTo = ref<string>('2025-12-31')

// утилита форматирования ISO -> "дд.мм.гггг"
const formatToRu = (iso: string) => {
  if (!iso) return ''
  const [y, m, d] = iso.split('-')
  return `${d}.${m}.${y}`
}

// отфильтрованная история по периоду
const filteredHistory = computed(() => {
  const from = dateFrom.value ? new Date(dateFrom.value) : null
  const to = dateTo.value ? new Date(dateTo.value) : null

  return historyItems.value.filter(item => {
    const d = new Date(item.date.split('.').reverse().join('-'))
    if (from && d < from) return false
    if (to && d > to) return false
    return true
  })
})

// общие суммы и баланс
const totalIncome = computed(() =>
  Object.values(incomeCategories.value).reduce((acc, v) => acc + v, 0)
)

const totalExpense = computed(() =>
  Object.values(expenseCategories.value).reduce((acc, v) => acc + v, 0)
)

const balance = computed(() => totalIncome.value - totalExpense.value)

// раскрытие карточек
const expanded = ref<null | 'income' | 'expenses' | 'history'>(null)

const incomeChartRef = ref<any>(null)
const expensesChartRef = ref<any>(null)

const toggleExpanded = (type: 'income' | 'expenses' | 'history') => {
  expanded.value = expanded.value === type ? null : type
}

// фильтр по чипам
const handleIncomeChipClick = (key: IncomeKey) => {
  incomeChartRef.value?.toggleCategory?.(key)
}

const handleExpenseChipClick = (key: ExpenseKey) => {
  expensesChartRef.value?.toggleCategory?.(key)
}

// базовые функции добавления
const addIncome = (key: IncomeKey, amount: number) => {
  if (!amount || amount <= 0) return
  incomeCategories.value[key] += amount
}

const addExpense = (key: ExpenseKey, amount: number) => {
  if (!amount || amount <= 0) return
  expenseCategories.value[key] += amount
}

// состояние форм добавления
const incomeAmount = ref<number | null>(null)
const incomeSelected = ref<IncomeKey>('salary')
const showIncomeForm = ref(false)
const incomeDate = ref<string>(todayISO)

const expenseAmount = ref<number | null>(null)
const expenseSelected = ref<ExpenseKey>('loan')
const showExpenseForm = ref(false)
const expenseDate = ref<string>(todayISO)

// подписи категорий для истории
const expenseTitles: Record<ExpenseKey, string> = {
  loan: 'Выплата по кредиту',
  cafe: 'Кафе и рестораны',
  subs: 'Подписка',
  people: 'Перевод',
  market: 'Супермаркет',
  taxi: 'Такси и каршеринг',
  transport: 'Транспорт',
  sport: 'Спорт и фитнес'
}

const incomeTitles: Record<IncomeKey, string> = {
  salary: 'Зарплата',
  other: 'Доход'
}

// отправка форм
const submitIncome = () => {
  if (!incomeAmount.value || incomeAmount.value <= 0) return
  addIncome(incomeSelected.value, incomeAmount.value)

  historyItems.value.push({
    id: Date.now(),
    date: formatToRu(incomeDate.value || todayISO),
    title: incomeTitles[incomeSelected.value],
    amount: incomeAmount.value,
    type: 'income'
  })

  incomeAmount.value = null
  incomeDate.value = todayISO
  showIncomeForm.value = false
}

const submitExpense = () => {
  if (!expenseAmount.value || expenseAmount.value <= 0) return
  addExpense(expenseSelected.value, expenseAmount.value)

  historyItems.value.push({
    id: Date.now(),
    date: formatToRu(expenseDate.value || todayISO),
    title: expenseTitles[expenseSelected.value],
    amount: -expenseAmount.value,
    type: 'expense'
  })

  expenseAmount.value = null
  expenseDate.value = todayISO
  showExpenseForm.value = false
}
</script>

<template>
  <div class="layout">
    <!-- Левый сайдбар -->
    <aside class="sidebar">
      <div class="sidebar__top">
        <div class="sidebar__avatar-wrap">
          <div class="sidebar__avatar sidebar__avatar--placeholder">
            АД
          </div>
        </div>

        <div class="sidebar__name">
          <div class="sidebar__name-line">Алферьев</div>
          <div class="sidebar__name-line">Даниил</div>
        </div>

        <div class="sidebar__wallets">
          <div
            class="sidebar__wallet sidebar__wallet--link"
            @click="toggleExpanded('income')"
          >
            <div class="sidebar__wallet-icon"></div>
            <span class="sidebar__wallet-text">Доходы</span>
          </div>
          <div
            class="sidebar__wallet sidebar__wallet--link"
            @click="toggleExpanded('expenses')"
          >
            <div class="sidebar__wallet-icon"></div>
            <span class="sidebar__wallet-text">Расходы</span>
          </div>
          <div
            class="sidebar__wallet sidebar__wallet--link"
            @click="toggleExpanded('history')"
          >
            <div class="sidebar__wallet-icon"></div>
            <span class="sidebar__wallet-text">История</span>
          </div>

          <div class="sidebar__wallet">
            <div class="sidebar__wallet-icon"></div>
            <span class="sidebar__wallet-text">Кошелек</span>
          </div>
          <div class="sidebar__wallet">
            <div class="sidebar__wallet-icon"></div>
            <span class="sidebar__wallet-text">Кошелек</span>
          </div>
        </div>
      </div>

      <div class="sidebar__bottom">
        <div class="sidebar__divider"></div>

        <div class="sidebar__wallet">
          <div class="sidebar__wallet-icon"></div>
          <span class="sidebar__wallet-text">Кошелек</span>
        </div>
        <div class="sidebar__wallet">
          <div class="sidebar__wallet-icon"></div>
          <span class="sidebar__wallet-text">Кошелек</span>
        </div>
        <div class="sidebar__wallet">
          <div class="sidebar__wallet-icon"></div>
          <span class="sidebar__wallet-text">Кошелек</span>
        </div>
      </div>
    </aside>

    <!-- Правая часть -->
    <main class="main">
      <!-- Обычная сетка -->
      <template v-if="!expanded">
        <div class="col-first">
          <section class="card card--top-left">
            <div class="balance-card">
              <div class="balance-card__top">
                <div class="balance-card__label">Всего на счетах</div>
                <div class="balance-card__chip">
                  Баланс
                </div>
              </div>

              <div
                class="balance-card__value"
                :class="{
                  'balance-card__value--positive': balance >= 0,
                  'balance-card__value--negative': balance < 0
                }"
              >
                {{ balance.toLocaleString('ru-RU') }} ₽
              </div>
            </div>
          </section>

          <section class="card card--bottom-left">
            <div class="history-card">
              <div class="history-card__title">История</div>

              <ul class="history-card__list">
                <li
                  v-for="item in filteredHistory"
                  :key="item.id"
                  class="history-card__row"
                >
                  <div class="history-card__left">
                    <div class="history-card__row-title">{{ item.title }}</div>
                    <div class="history-card__row-date">{{ item.date }}</div>
                  </div>
                  <div
                    class="history-card__amount"
                    :class="item.amount >= 0 ? 'history-card__amount--income' : 'history-card__amount--expense'"
                  >
                    {{ item.amount >= 0 ? '+' : '' }}{{ item.amount.toLocaleString('ru-RU') }} ₽
                  </div>
                </li>
              </ul>
            </div>
          </section>
        </div>

        <section class="card card--middle">
          <IncomeChart :values="incomeCategories" ref="incomeChartRef" />
        </section>

        <section class="card card--right">
          <span>РЕКОМЕНДАЦИИ</span>
        </section>

        <section class="card card--bottom-middle">
          <ExpensesChart :values="expenseCategories" ref="expensesChartRef" />
        </section>
      </template>

      <!-- Развёрнутая карточка -->
      <template v-else>
        <section class="card card--full">
          <header class="card-full__header">
            <h2 class="card-full__title">
              {{
                expanded === 'income'
                  ? 'История доходов'
                  : expanded === 'expenses'
                    ? 'История расходов'
                    : 'История операций'
              }}
            </h2>
            <button
              type="button"
              class="card-full__close"
              @click="expanded = null"
            >
              Назад
            </button>
          </header>

          <!-- панель календаря -->
          <div class="date-filter">
            <div class="date-filter__label">Период</div>
            <div class="date-filter__inputs">
              <input
                v-model="dateFrom"
                type="date"
                class="date-filter__input"
              />
              <span class="date-filter__dash">—</span>
              <input
                v-model="dateTo"
                type="date"
                class="date-filter__input"
              />
            </div>
          </div>

          <div
            class="card-full__body"
            :class="expanded === 'history' ? 'card-full__body--history' : ''"
          >
            <div class="card-full__left">
              <div class="card-full__chart">
                <IncomeChart
                  v-if="expanded === 'income'"
                  :values="incomeCategories"
                  ref="incomeChartRef"
                />
                <ExpensesChart
                  v-else-if="expanded === 'expenses'"
                  :values="expenseCategories"
                  ref="expensesChartRef"
                />
                <div v-else class="history-card history-card--full">
                  <ul class="history-card__list">
                    <li
                      v-for="item in filteredHistory"
                      :key="item.id"
                      class="history-card__row"
                    >
                      <div class="history-card__left">
                        <div class="history-card__row-title">{{ item.title }}</div>
                        <div class="history-card__row-date">{{ item.date }}</div>
                      </div>
                      <div
                        class="history-card__amount"
                        :class="item.amount >= 0 ? 'history-card__amount--income' : 'history-card__amount--expense'"
                      >
                        {{ item.amount >= 0 ? '+' : '' }}{{ item.amount.toLocaleString('ru-RU') }} ₽
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <!-- Правая колонка только для доходов/расходов -->
            <div
              class="card-full__right"
              v-if="expanded === 'income' || expanded === 'expenses'"
            >
              <!-- Доходы -->
              <template v-if="expanded === 'income'">
                <button
                  class="chip chip--button chip--salary"
                  type="button"
                  @click="handleIncomeChipClick('salary')"
                >
                  <span class="chip__dot chip__dot--salary"></span>
                  <span class="chip__label">Зарплата</span>
                  <span class="chip__value">
                    {{ incomeCategories.salary.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--income-other"
                  type="button"
                  @click="handleIncomeChipClick('other')"
                >
                  <span class="chip__dot chip__dot--income-other"></span>
                  <span class="chip__label">Другое</span>
                  <span class="chip__value">
                    {{ incomeCategories.other.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--add"
                  type="button"
                  @click="showIncomeForm = !showIncomeForm"
                >
                  <span class="chip__plus">+</span>
                  <span class="chip__label">
                    {{ showIncomeForm ? 'Скрыть форму' : 'Добавить доход' }}
                  </span>
                </button>

                <div v-if="showIncomeForm" class="add-form">
                  <input
                    v-model.number="incomeAmount"
                    type="number"
                    min="0"
                    class="add-form__input"
                    placeholder="Сумма, ₽"
                  />

                  <select v-model="incomeSelected" class="add-form__select">
                    <option value="salary">Зарплата</option>
                    <option value="other">Другое</option>
                  </select>

                  <input
                    v-model="incomeDate"
                    type="date"
                    class="add-form__input add-form__input--date"
                  />

                  <button
                    type="button"
                    class="add-form__submit"
                    @click="submitIncome"
                  >
                    Добавить доход
                  </button>
                </div>
              </template>

              <!-- Расходы -->
              <template v-else>
                <button
                  class="chip chip--button chip--loan"
                  type="button"
                  @click="handleExpenseChipClick('loan')"
                >
                  <span class="chip__dot chip__dot--loan"></span>
                  <span class="chip__label">Выплаты по кредитам</span>
                  <span class="chip__value">
                    {{ expenseCategories.loan.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--cafe"
                  type="button"
                  @click="handleExpenseChipClick('cafe')"
                >
                  <span class="chip__dot chip__dot--cafe"></span>
                  <span class="chip__label">Кафе и рестораны</span>
                  <span class="chip__value">
                    {{ expenseCategories.cafe.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--subs"
                  type="button"
                  @click="handleExpenseChipClick('subs')"
                >
                  <span class="chip__dot chip__dot--subs"></span>
                  <span class="chip__label">Подписки</span>
                  <span class="chip__value">
                    {{ expenseCategories.subs.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--people"
                  type="button"
                  @click="handleExpenseChipClick('people')"
                >
                  <span class="chip__dot chip__dot--people"></span>
                  <span class="chip__label">Переводы людям</span>
                  <span class="chip__value">
                    {{ expenseCategories.people.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--market"
                  type="button"
                  @click="handleExpenseChipClick('market')"
                >
                  <span class="chip__dot chip__dot--market"></span>
                  <span class="chip__label">Супермаркеты</span>
                  <span class="chip__value">
                    {{ expenseCategories.market.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--taxi"
                  type="button"
                  @click="handleExpenseChipClick('taxi')"
                >
                  <span class="chip__dot chip__dot--taxi"></span>
                  <span class="chip__label">Такси и каршеринг</span>
                  <span class="chip__value">
                    {{ expenseCategories.taxi.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--transport"
                  type="button"
                  @click="handleExpenseChipClick('transport')"
                >
                  <span class="chip__dot chip__dot--transport"></span>
                  <span class="chip__label">Транспорт</span>
                  <span class="chip__value">
                    {{ expenseCategories.transport.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--sport"
                  type="button"
                  @click="handleExpenseChipClick('sport')"
                >
                  <span class="chip__dot chip__dot--sport"></span>
                  <span class="chip__label">Спорт и фитнес</span>
                  <span class="chip__value">
                    {{ expenseCategories.sport.toLocaleString('ru-RU') }} ₽
                  </span>
                </button>

                <button
                  class="chip chip--button chip--add"
                  type="button"
                  @click="showExpenseForm = !showExpenseForm"
                >
                  <span class="chip__plus">+</span>
                  <span class="chip__label">
                    {{ showExpenseForm ? 'Скрыть форму' : 'Добавить расход' }}
                  </span>
                </button>

                <div v-if="showExpenseForm" class="add-form">
                  <input
                    v-model.number="expenseAmount"
                    type="number"
                    min="0"
                    class="add-form__input"
                    placeholder="Сумма, ₽"
                  />

                  <select v-model="expenseSelected" class="add-form__select">
                    <option value="loan">Выплаты по кредитам</option>
                    <option value="cafe">Кафе и рестораны</option>
                    <option value="subs">Подписки</option>
                    <option value="people">Переводы людям</option>
                    <option value="market">Супермаркеты</option>
                    <option value="taxi">Такси и каршеринг</option>
                    <option value="transport">Транспорт</option>
                    <option value="sport">Спорт и фитнес</option>
                  </select>

                  <input
                    v-model="expenseDate"
                    type="date"
                    class="add-form__input add-form__input--date"
                  />

                  <button
                    type="button"
                    class="add-form__submit"
                    @click="submitExpense"
                  >
                    Добавить расход
                  </button>
                </div>
              </template>
            </div>
          </div>
        </section>
      </template>
    </main>
  </div>
</template>

<style scoped lang="scss">
.layout {
  height: 100vh;
  background-color: #e5e5e5;
  display: grid;
  grid-template-columns: 260px 1fr;
}

/* Сайдбар */
.sidebar {
  background-color: #e4dfff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 32px 24px;
  box-sizing: border-box;
}

.sidebar__top {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.sidebar__avatar-wrap {
  display: flex;
  justify-content: center;
}

.sidebar__avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
}

.sidebar__avatar--placeholder {
  background-color: #d1d5db;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #4b5563;
  font-size: 24px;
}

.sidebar__name {
  text-align: center;
  font-size: 14px;
  color: #111827;
}

.sidebar__name-line + .sidebar__name-line {
  margin-top: 2px;
}

.sidebar__wallets,
.sidebar__bottom {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 24px;
}

.sidebar__wallet {
  display: flex;
  align-items: center;
  gap: 8px;
}

.sidebar__wallet--link {
  cursor: pointer;
}

.sidebar__wallet--link:hover .sidebar__wallet-text {
  text-decoration: underline;
}

.sidebar__wallet-icon {
  width: 26px;
  height: 18px;
  border-radius: 4px;
  background-color: #4ade80;
}

.sidebar__wallet-text {
  font-size: 13px;
  color: #111827;
}

.sidebar__divider {
  height: 1px;
  background-color: #9ca3af;
  margin: 8px 0 8px;
}

/* Правая часть: основная сетка 2x3 */
.main {
  box-sizing: border-box;
  padding: 24px 32px;
  height: 100%;
  min-height: 0;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  row-gap: 20px;
  column-gap: 20px;
}

/* Первый столбец: внутренняя сетка 1:2 */
.col-first {
  grid-column: 1 / 2;
  grid-row: 1 / 3;
  display: grid;
  grid-template-rows: 1fr 2fr;
  row-gap: 20px;
  height: 100%;
}

/* Карточки */
.card {
  background-color: #d4d4d4;
  border-radius: 20px;
  padding: 16px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
}

.card--middle {
  grid-column: 2 / 3;
  grid-row: 1 / 2;
}

.card--bottom-middle {
  grid-column: 2 / 3;
  grid-row: 2 / 3;
}

.card--right {
  grid-column: 3 / 4;
  grid-row: 1 / 3;
}

/* Развёрнутая карточка */
.card--full {
  grid-column: 1 / 4;
  grid-row: 1 / 3;
  background-color: #e5e7eb;
}

.card-full__header {
  display: flex;
  align-items: center;
  justify-content: space_between;
  margin-bottom: 8px;
}

.card-full__title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #111827;
}

.card-full__close {
  border: none;
  background: #e5e7eb;
  border-radius: 999px;
  padding: 6px 14px;
  font-size: 12px;
  cursor: pointer;
  color: #374151;
}

.card-full__close:hover { background: #d1d5db; }

/* панель календаря */
.date-filter {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  margin-bottom: 12px;
  padding: 8px 12px;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.7);
  max-width: 460px;
}

.date-filter__label {
  font-size: 13px;
  color: #6b7280;
}

.date-filter__inputs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.date-filter__input {
  border-radius: 999px;
  border: 1px solid #d1d5db;
  padding: 4px 10px;
  font-size: 12px;
  color: #111827;
  background-color: #f9fafb;
  outline: none;
}

.date-filter__input:focus {
  border-color: #4f46e5;
}

.date-filter__dash {
  font-size: 13px;
  color: #6b7280;
}

.card-full__body {
  flex: 1;
  display: grid;
  grid-template-columns: 3fr 1.4fr;
  gap: 24px;
  align-items: stretch;
}

/* когда открыта история — одна колонка */
.card-full__body--history {
  grid-template-columns: 1fr;
}

.card-full__left {
  background: transparent;
  border-radius: 12px;
  padding: 0;
  display: flex;
  flex-direction: column;
}

.card-full__chart { flex: 1; min-height: 0; }

.card-full__right {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* карточка баланса */
.balance-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 100%;
  padding: 8px 4px;
}

.balance-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.balance-card__label {
  font-size: 13px;
  color: #6b7280;
}

.balance-card__chip {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 999px;
  background-color: #111827;
  color: #f9fafb;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.balance-card__value {
  font-size: 28px;
  font-weight: 700;
  color: #111827;
}

.balance-card__value--positive {
  color: #16a34a;
}

.balance-card__value--negative {
  color: #dc2626;
}

/* история операций */
.history-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.history-card__title {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  margin-bottom: 8px;
}

.history-card__list {
  list-style: none;
  padding: 4px 0;
  margin: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-full__body--history .history-card__list {
  justify-content: flex-start;
  gap: 16px;
}

.history-card__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 13px;
  color: #4b5563;
  padding: 6px 10px;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.7);
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  transition: background-color 0.15s ease, transform 0.15s ease;
}

.history-card__row:hover {
  background-color: rgba(255, 255, 255, 0.95);
  transform: translateY(-1px);
}

.history-card__left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.history-card__row-title {
  font-weight: 500;
  color: #111827;
}

.history-card__row-date {
  font-size: 11px;
  color: #9ca3af;
}

.history-card__amount {
  font-weight: 600;
  white-space: nowrap;
  font-size: 13px;
}

.history-card__amount--income {
  color: #16a34a;
}

.history-card__amount--expense {
  color: #dc2626;
}

.history-card--full {
  background: transparent;
  padding: 0;
}

/* чипы */
.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 14px;
  color: #4b5563;
  max-width: 100%;
}

.chip--button {
  border: none;
  background: transparent;
  cursor: pointer;
  text-align: left;
}

.chip--button:hover { filter: brightness(0.97); }

.chip__dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  flex-shrink: 0;
}

.chip__label { font-weight: 500; }

.chip__value {
  margin-left: 4px;
  font-weight: 500;
  white-space: nowrap;
}

/* кнопка "Добавить" */
.chip--add { background-color: #f3f4f6; color: #4b5563; }
.chip--add:hover { background-color: #e5e7eb; }

.chip__plus {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 1px solid #9ca3af;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
}

/* цвета чипов */
.chip--salary { background-color: #ecfdf3; }
.chip__dot--salary { background-color: #22c55e; }

.chip--income-other { background-color: #e7f0ff; }
.chip__dot--income-other { background-color: #3b82f6; }

.chip--loan { background-color: #fff4ea; }
.chip__dot--loan { background-color: #f97316; }
.chip--cafe { background-color: #ecfdf3; }
.chip__dot--cafe { background-color: #22c55e; }
.chip--subs { background-color: #f7ecff; }
.chip__dot--subs { background-color: #a855f7; }
.chip--people { background-color: #e7f0ff; }
.chip__dot--people { background-color: #3b82f6; }
.chip--market { background-color: #fff9dd; }
.chip__dot--market { background-color: #facc15; }
.chip--taxi { background-color: #ffe7f2; }
.chip__dot--taxi { background-color: #ec4899; }
.chip--transport { background-color: #e3f6ff; }
.chip__dot--transport { background-color: #0ea5e9; }
.chip--sport { background-color: #e5fff3; }
.chip__dot--sport { background-color: #10b981; }

/* форма добавления */
.add-form {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 12px;
  margin-left: 4px;
}

.add-form__input,
.add-form__select {
  border-radius: 999px;
  border: 1px solid #d1d5db;
  padding: 6px 12px;
  font-size: 13px;
  outline: none;
}

.add-form__input--date {
  font-size: 12px;
}

.add-form__input:focus,
.add-form__select:focus {
  border-color: #4f46e5;
}

.add-form__submit {
  align-self: flex-start;
  border-radius: 999px;
  border: none;
  padding: 6px 14px;
  font-size: 13px;
  background-color: #4f46e5;
  color: #f9fafb;
  cursor: pointer;
}

.add-form__submit:hover {
  background-color: #4338ca;
}

/* скрыть легенду в развёрнутой карточке */
.card--full :deep(.chart-card__legend) {
  display: none;
}
</style>
