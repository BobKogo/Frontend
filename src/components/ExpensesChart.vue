<script setup lang="ts">
import { computed, ref, defineExpose, defineProps } from 'vue'
import { Pie } from 'vue-chartjs'
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  Chart
} from 'chart.js'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

type ExpenseKey =
  | 'loan'
  | 'cafe'
  | 'subs'
  | 'people'
  | 'market'
  | 'taxi'
  | 'transport'
  | 'sport'

const props = defineProps<{
  values: Record<ExpenseKey, number>
}>()

const categories = computed(() => [
  { key: 'loan' as ExpenseKey, label: 'Выплаты по кредитам', value: props.values.loan, color: '#f97316' },
  { key: 'cafe' as ExpenseKey, label: 'Кафе и рестораны', value: props.values.cafe, color: '#22c55e' },
  { key: 'subs' as ExpenseKey, label: 'Подписки', value: props.values.subs, color: '#a855f7' },
  { key: 'people' as ExpenseKey, label: 'Переводы людям', value: props.values.people, color: '#3b82f6' },
  { key: 'market' as ExpenseKey, label: 'Супермаркеты', value: props.values.market, color: '#facc15' },
  { key: 'taxi' as ExpenseKey, label: 'Такси и каршеринг', value: props.values.taxi, color: '#ec4899' },
  { key: 'transport' as ExpenseKey, label: 'Транспорт', value: props.values.transport, color: '#0ea5e9' },
  { key: 'sport' as ExpenseKey, label: 'Спорт и фитнес', value: props.values.sport, color: '#10b981' }
])

const activeCategory = ref<ExpenseKey | null>(null)

const visibleCategories = computed(() => {
  if (!activeCategory.value) return categories.value
  return categories.value.filter((c) => c.key === activeCategory.value)
})

const chartData = computed(() => ({
  labels: visibleCategories.value.map((c) => c.label),
  datasets: [
    {
      data: visibleCategories.value.map((c) => c.value),
      backgroundColor: visibleCategories.value.map((c) => c.color),
      borderWidth: 0,
      cutout: '60%'
    }
  ]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx: any) => `${ctx.label}: ${ctx.parsed} ₽`
      }
    }
  }
}

const centerTextPlugin = {
  id: 'centerTextExpenses',
  afterDraw(chart: Chart) {
    const { ctx } = chart
    const meta = chart.getDatasetMeta(0)
    if (!meta || !meta.data || !meta.data.length) return

    const x = (meta.data[0] as any).x
    const y = (meta.data[0] as any).y

    const total = visibleCategories.value.reduce((sum, c) => sum + c.value, 0)
    const text = total.toLocaleString('ru-RU') + ' ₽'

    ctx.save()
    ctx.font =
      '600 16px system-ui, -apple-system, BlinkMacSystemFont, sans-serif'
    ctx.fillStyle = '#111827'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, x, y)
    ctx.restore()
  }
}

const toggleCategory = (key: ExpenseKey) => {
  activeCategory.value = activeCategory.value === key ? null : key
}

defineExpose({
  toggleCategory
})
</script>

<template>
  <div class="chart-card">
    <h3 class="chart-card__title">Расходы</h3>

    <div class="chart-card__body">
      <Pie :data="chartData" :options="chartOptions" :plugins="[centerTextPlugin]" />
    </div>

    <ul class="chart-card__legend">
      <li
        v-for="cat in categories"
        :key="cat.key"
        :class="['legend-item', { 'legend-item--active': activeCategory === cat.key }]"
        @click="toggleCategory(cat.key)"
      >
        <span
          class="legend-item__dot"
          :style="{ backgroundColor: cat.color }"
        ></span>
        <span class="legend-item__label">{{ cat.label }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss">
.chart-card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.chart-card__title {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}

.chart-card__body {
  flex: 1;
  min-height: 0;
}

.chart-card__legend {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  font-size: 12px;
  color: #374151;
}

.legend-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  opacity: 0.7;
}

.legend-item--active {
  opacity: 1;
  font-weight: 600;
}

.legend-item__dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.legend-item__label {
  white-space: nowrap;
}
</style>
