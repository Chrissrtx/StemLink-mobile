import client from '../api/client'
import type { MentorshipSessionResponse, SessionFeedbackDTO } from '../types'

export const sessionsService = {
  list: (status?: string, signal?: AbortSignal) =>
    client.get<MentorshipSessionResponse[]>('/api/sessions', { params: { status }, signal }),

  submitFeedback: (sessionId: number, data: SessionFeedbackDTO) =>
    client.post(`/api/sessions/${sessionId}/feedback`, data),
}
