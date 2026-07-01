export type Category = {
  id: number
  name: string
  description: string
  status: 'Đang hiển thị' | 'Tạm ẩn'
}

export type Product = {
  id: number
  name: string
  category: string
  price: string
  salePrice: string
  status: 'Đang bán' | 'Tạm ẩn'
  image: string
  description: string
}

export type User = {
  id: number
  username: string
  name: string
  email: string
  role: string
  status: 'Hoạt động' | 'Tạm khóa'
}

export type Order = {
  id: number
  code: string
  customerName: string
  mobile: string
  total: string
  status: 'Chờ xử lý' | 'Đã xác nhận' | 'Hoàn tất'
  createdAt: string
}

export const categories: Category[] = [
  {
    id: 1,
    name: 'Chó Corgi',
    description: 'Giống chó nhỏ, thân thiện, phù hợp nuôi trong gia đình.',
    status: 'Đang hiển thị',
  },
  {
    id: 2,
    name: 'Chó Poodle',
    description: 'Giống chó thông minh, lông xoăn, dễ huấn luyện.',
    status: 'Đang hiển thị',
  },
  {
    id: 3,
    name: 'Mèo Anh Lông Ngắn',
    description: 'Giống mèo dễ nuôi, hiền lành, ngoại hình đáng yêu.',
    status: 'Đang hiển thị',
  },
  {
    id: 4,
    name: 'Mèo Ragdoll',
    description: 'Giống mèo lông dài, tính cách dịu dàng.',
    status: 'Tạm ẩn',
  },
]

export const products: Product[] = [
  {
    id: 1,
    name: 'Chó Corgi Pembroke Welsh',
    category: 'Chó Corgi',
    price: '15.000.000 đ',
    salePrice: '12.000.000 đ',
    status: 'Đang bán',
    image: '/images/pet-house-login.jpg',
    description: 'Corgi thuần chủng, 3 tháng tuổi, đã tiêm phòng đầy đủ.',
  },
  {
    id: 2,
    name: 'Chó Poodle Toy',
    category: 'Chó Poodle',
    price: '12.000.000 đ',
    salePrice: '10.000.000 đ',
    status: 'Đang bán',
    image: '/images/pet-house-login.jpg',
    description: 'Poodle nhỏ, thông minh, phù hợp căn hộ.',
  },
  {
    id: 3,
    name: 'Mèo Anh Lông Ngắn Cinnamon',
    category: 'Mèo Anh Lông Ngắn',
    price: '8.000.000 đ',
    salePrice: '6.500.000 đ',
    status: 'Đang bán',
    image: '/images/pet-house-login.jpg',
    description: 'Mèo Anh lông ngắn màu cinnamon, dễ nuôi.',
  },
  {
    id: 4,
    name: 'Mèo Ragdoll Blue',
    category: 'Mèo Ragdoll',
    price: '27.000.000 đ',
    salePrice: '22.000.000 đ',
    status: 'Tạm ẩn',
    image: '/images/pet-house-login.jpg',
    description: 'Ragdoll màu blue, mắt xanh, lông mềm.',
  },
]

export const users: User[] = [
  {
    id: 1,
    username: 'admin',
    name: 'Quản trị viên',
    email: 'admin@petshop.vn',
    role: 'ROLE_ADMIN',
    status: 'Hoạt động',
  },
  {
    id: 2,
    username: 'staff',
    name: 'Nhân viên',
    email: 'staff@petshop.vn',
    role: 'ROLE_STAFF',
    status: 'Hoạt động',
  },
  {
    id: 3,
    username: 'user',
    name: 'Khách hàng',
    email: 'user@petshop.vn',
    role: 'ROLE_USER',
    status: 'Hoạt động',
  },
]

export const orders: Order[] = [
  {
    id: 1,
    code: 'DH-20260630-001',
    customerName: 'Nguyễn Minh Anh',
    mobile: '0901234567',
    total: '22.000.000 đ',
    status: 'Chờ xử lý',
    createdAt: '30/06/2026',
  },
  {
    id: 2,
    code: 'DH-20260630-002',
    customerName: 'Trần Quốc Bảo',
    mobile: '0912345678',
    total: '10.000.000 đ',
    status: 'Đã xác nhận',
    createdAt: '30/06/2026',
  },
  {
    id: 3,
    code: 'DH-20260629-003',
    customerName: 'Lê Thu Hà',
    mobile: '0987654321',
    total: '6.500.000 đ',
    status: 'Hoàn tất',
    createdAt: '29/06/2026',
  },
]
