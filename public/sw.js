self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {}

  // ожидаемый формат от твоего сервиса:
  // { notification: { title, body, data? } }
  const n = data.notification || data

  const title = n.title || 'Новое уведомление'
  const options = {
    body: n.body || '',
    data: n.data || null,
    icon: '/favicon.ico',
  }

  event.waitUntil(self.registration.showNotification(title, options))
})
