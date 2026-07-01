import { apiPost } from './api'

export interface ContactPayload {
  name: string
  email: string
  mobile: string
  address: string
  message: string
}

export async function sendContactMessage(payload: ContactPayload): Promise<void> {
  return apiPost<void>('/api/contact', payload)
}
