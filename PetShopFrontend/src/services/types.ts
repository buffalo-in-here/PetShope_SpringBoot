// Kiểu dữ liệu khớp với DTO trả về từ PetShopBackEnd.

export type ApiResponse<T> = {
  code: number | string
  message: string | null
  data: T
}

export type PageResponse<T> = {
  content: T[]
  currentPage: number
  pageSize: number
  totalPages: number
  totalItems: number
}

export type UserResponse = {
  id: number
  username: string
  name: string | null
  email: string | null
  mobile: string | null
  address: string | null
  status: boolean
  roles: string[]
}

export type LoginResponse = {
  token: string
  user: UserResponse
}

export type CategoryResponse = {
  id: number
  name: string
  description: string | null
  seo: string | null
  status: boolean
}

export type ProductImageResponse = {
  id: number
  title: string | null
  path: string | null
}

export type ProductResponse = {
  id: number
  name: string
  avatar: string | null
  price: number | null
  salePrice: number | null
  shortDescription: string | null
  detailDescription: string | null
  isHot: boolean | null
  seo: string | null
  status: boolean
  categoryId: number | null
  categoryName: string | null
  avgRating: number | null
  reviewCount: number | null
  images: ProductImageResponse[] | null
}

export type ProductReviewResponse = {
  id: number
  rating: number
  comment: string | null
  userName: string | null
  createDate: string | null
}

export type ProductDetailResponse = {
  product: ProductResponse
  reviews: ProductReviewResponse[]
  relatedProducts: ProductResponse[]
}

export type SaleOrderProductResponse = {
  id: number
  productId: number | null
  productName: string | null
  quantity: number | null
  price: number | null
}

export type SaleOrderResponse = {
  id: number
  code: string
  total: number | null
  customerName: string | null
  customerMobile: string | null
  customerEmail: string | null
  customerAddress: string | null
  createDate: string | null
  status: boolean
  items: SaleOrderProductResponse[] | null
}

export type DashboardResponse = {
  newClient: number
  newProduct: number
  newTotalPrice: number
  totalProduct: number
}

// --- Chat & Notification Types ---
export type ChatMemberResponse = {
  userId: number
  username: string
  joinedDate: string
}

export type ChatMessageResponse = {
  id: number
  roomId: number
  content: string
  createDate: string
  senderId: number
  senderName: string
}

export type ChatRoomResponse = {
  id: number
  type: 'DIRECT' | 'GROUP'
  name: string | null
  createDate: string
  members: ChatMemberResponse[]
  lastMessage: ChatMessageResponse | null
}

export type CreateChatRoomRequest = {
  type: 'DIRECT' | 'GROUP'
  name?: string
  memberIds: number[]
}

export type ChatMessageRequest = {
  roomId: number
  content: string
}

export type NotificationResponse = {
  id: number
  type: 'FEEDBACK' | 'ORDER_NEW' | 'CONTACT' | 'ORDER_STATUS' | 'COMMENT_REPLY'
  title: string
  content: string
  refUrl: string | null
  isRead: boolean
  createDate: string
}

