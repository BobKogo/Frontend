import { defineStore } from 'pinia'

export type NotificationItem = {
  id: number
  title: string
  body: string
  type?: 'info' | 'success' | 'error'
}

let lastId = 0

// base64url -> Uint8Array
function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding)
    .replace(/-/g, '+')
    .replace(/_/g, '/')

  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

export const useNotificationStore = defineStore('notifications', {
  state: () => ({
    list: [] as NotificationItem[],
  }),

  actions: {
    add(title: string, body: string, type: NotificationItem['type'] = 'info') {
      this.list.push({ id: ++lastId, title, body, type })
    },

    remove(id: number) {
      this.list = this.list.filter(n => n.id !== id)
    },

    clear() {
      this.list = []
    },

    async initWebPush(userId: string) {
      if (!('serviceWorker' in navigator) || !('PushManager' in window)) return

      const permission = await Notification.requestPermission()
      if (permission !== 'granted') return

      try {
        // 1. тянем VAPID public key с бэка
        const vkResp = await fetch('http://localhost:8080/api/vapid-key')
        if (!vkResp.ok) return

        const { publicKey } = await vkResp.json() as { publicKey: string }
        console.log('VAPID publicKey from backend:', publicKey)

        // 2. регистрируем SW
        await navigator.serviceWorker.register('/sw.js')

        // 3. ждём активный SW
        const reg = await navigator.serviceWorker.ready

        // 4. подписываемся на push с ключом из бэка
        const subscription = await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(publicKey) as unknown as BufferSource,
        })

        // 5. отправляем подписку на бэкенд
        await fetch('http://localhost:8080/api/subscribe', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-User-ID': userId,
          },
          body: JSON.stringify(subscription),
        })

        this.add('Подписка', 'Web Push подписка оформлена', 'success')
      } catch (e) {
        console.error('initWebPush error', e)
      }
    },
  },
})
