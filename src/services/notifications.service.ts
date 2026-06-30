import client from '../api/client'
import type { NotificationResponse, Page } from '../types'

export const notificationsService = {
  list: (params: { page?: number; size?: number }, signal?: AbortSignal) =>
    client.get<Page<NotificationResponse>>('/api/notifications', { params, signal }),

  markRead: (id: number) =>
    client.patch(`/api/notifications/${id}/read`),
}
