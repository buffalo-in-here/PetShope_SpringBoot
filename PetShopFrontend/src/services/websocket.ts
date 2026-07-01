import { Client, type IMessage, type StompSubscription } from '@stomp/stompjs'
import SockJS from 'sockjs-client'
import { getToken } from './api'

class WebSocketService {
  private client: Client | null = null
  private connected = false
  private connectCallbacks: (() => void)[] = []

  /**
   * Khởi tạo kết nối WebSocket với backend qua SockJS
   */
  connect() {
    if (this.client) {
      return
    }

    const socketUrl = '/ws' // Sử dụng proxy cấu hình ở vite.config.ts

    const stompClient = new Client({
      webSocketFactory: () => new SockJS(socketUrl),
      debug: (str) => {
        console.debug('[WS DEBUG]', str)
      },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
    })

    // Trước khi kết nối, đính kèm JWT token vào header của STOMP CONNECT
    stompClient.beforeConnect = () => {
      const token = getToken()
      if (token) {
        stompClient.connectHeaders = {
          Authorization: `Bearer ${token}`,
        }
      }
    }

    stompClient.onConnect = (frame) => {
      console.log('[WS] Connected to WebSocket', frame)
      this.connected = true
      this.connectCallbacks.forEach((cb) => cb())
      this.connectCallbacks = []
    };

    stompClient.onDisconnect = () => {
      console.log('[WS] Disconnected')
      this.connected = false
    }

    stompClient.onStompError = (frame) => {
      console.error('[WS ERROR] STOMP Broker error: ' + frame.headers['message'])
      console.error('[WS ERROR] Details: ' + frame.body)
    }

    stompClient.activate()
    this.client = stompClient
  }

  /**
   * Ngắt kết nối
   */
  disconnect() {
    if (this.client) {
      this.client.deactivate()
      this.client = null
      this.connected = false
    }
  }

  /**
   * Đăng ký nhận tin nhắn từ một topic cụ thể.
   * Hỗ trợ tự động đợi cho đến khi kết nối thành công.
   */
  subscribe(destination: string, callback: (message: IMessage) => void): StompSubscription | null {
    if (!this.client) {
      this.connect()
    }

    if (this.connected && this.client) {
      return this.client.subscribe(destination, callback)
    }

    // Nếu chưa kết nối, đợi connect xong rồi subscribe
    const subWrapper: { unsubscribe: () => void } = {
      unsubscribe: () => {},
    }

    const onConnectCallback = () => {
      if (this.client) {
        const sub = this.client.subscribe(destination, callback)
        subWrapper.unsubscribe = () => sub.unsubscribe()
      }
    }

    this.connectCallbacks.push(onConnectCallback)

    return subWrapper as StompSubscription
  }

  /**
   * Gửi tin nhắn qua WebSocket STOMP
   */
  send(destination: string, body: unknown) {
    if (this.client && this.connected) {
      this.client.publish({
        destination,
        body: JSON.stringify(body),
      })
    } else {
      console.warn('[WS] Chưa kết nối, không thể gửi tin tới:', destination)
    }
  }
}

export const wsService = new WebSocketService()
export default wsService
