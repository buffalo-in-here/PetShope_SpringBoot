import Swal from 'sweetalert2'

export async function confirmAlert(title: string, text: string): Promise<boolean> {
  const result = await Swal.fire({
    title,
    text,
    icon: 'question',
    showCancelButton: true,
    confirmButtonColor: '#2f8f5b', // Matches var(--brand)
    cancelButtonColor: '#94a3b8',
    confirmButtonText: 'Đồng ý',
    cancelButtonText: 'Hủy bỏ',
    background: '#ffffff',
    customClass: {
      popup: 'swal2-premium-popup',
    }
  })
  return result.isConfirmed
}

export type ToastVariant = 'success' | 'error' | 'info'

export interface ToastMessage {
  message: string
  variant: ToastVariant
}

export function showToast(message: string, variant: ToastVariant = 'info'): void {
  const event = new CustomEvent<ToastMessage>('app-toast', {
    detail: { message, variant }
  })
  window.dispatchEvent(event)
}
