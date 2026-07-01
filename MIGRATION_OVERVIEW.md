# PetShop — Tổng quan dự án

## Workspace này gồm 3 thư mục chính

| Thư mục | Vai trò |
|---|---|
| `PetShopBackEnd` | Backend API mới (Spring Boot 4.1, Java 17, JWT) |
| `PetShopFrontend` | Frontend mới (React 19, TypeScript, Vite) |
| `PetShopWeb_OldVersion` | Hệ thống cũ (Spring MVC + JSP) — chỉ dùng để tra cứu nghiệp vụ khi cần |

---

## Trạng thái migration (tính đến 2026-06)

### Backend (`PetShopBackEnd`) — **Đã hoàn thành**

- Auth: JWT login/register, BCrypt, SecurityFilterChain
- Public API: danh sách sản phẩm (search/sort/filter/paginate), chi tiết sản phẩm, review
- Admin API: CRUD Category, Product (multipart upload), User, Order, Dashboard
- Seeder: roles, users, categories, ~45 sản phẩm mẫu
- Swagger: `/swagger-ui.html`
- DB: `petshop` (MySQL)

### Frontend (`PetShopFrontend`) — **Đã hoàn thành phần lớn**

- Auth: login, register, logout — dùng JWT thật
- Client: trang chủ, chi tiết sản phẩm, đánh giá
- Admin: Dashboard (recharts), CategoryList, ProductList, UserList, OrderList
- Proxy Vite: `/api`, `/auth`, `/UploadFiles` → `localhost:8080`

**Còn thiếu:**
- Admin form (CategoryForm, ProductForm, UserForm) chưa kết nối API thật
- Cart / đặt hàng phía client chưa có state management
- Contact form chưa gọi API

---

## Domain chính

`User` · `Role` · `Category` · `Product` · `ProductImage` · `ProductReview` · `SaleOrder` · `SaleOrderProduct`

---

## Tài khoản mặc định (seeder)

| Username | Password | Role |
|---|---|---|
| admin | 123456 | ROLE_ADMIN |
| staff | 123456 | ROLE_STAFF |
| user | 123456 | ROLE_USER |
