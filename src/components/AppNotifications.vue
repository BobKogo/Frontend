<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useNotificationStore } from '../stores/notificationStore'

const store = useNotificationStore()
const { list } = storeToRefs(store)
const { remove } = store
</script>

<template>
  <div class="toast-container">
    <div
      v-for="n in list"
      :key="n.id"
      class="toast"
      :class="`toast--${n.type}`"
      @click="remove(n.id)"
    >
      <strong>{{ n.title }}</strong><br />
      <span>{{ n.body }}</span>
    </div>
  </div>
</template>

<style>
.toast-container {
  position: fixed;
  right: 16px;
  bottom: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  z-index: 9999;
}

.toast {
  padding: 8px 12px;
  border-radius: 4px;
  background: #333;
  color: #fff;
  cursor: pointer;
  min-width: 240px;
}

.toast--success {
  background: #16a34a;
}

.toast--error {
  background: #dc2626;
}
</style>
