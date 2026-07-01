# Project Rules

## Frontend

- **Không build frontend sau mỗi lần sửa code.** Chỉ build khi user yêu cầu hoặc khi cần kiểm tra production bundle. Dev server (`npm run dev`) đã có hot reload, không cần `npm run build` để verify từng thay đổi.

### Cấu trúc thư mục

- Tách màn hình theo nhóm nghiệp vụ: `src/pages/admin` cho màn quản trị và `src/pages/client` cho màn khách hàng.
- Các component dùng chung đặt trong `src/layout`, ví dụ `Header`, `Footer`, `Navbar`, `Loading`, `Toasty`, `Paging`.
- Mỗi page/component React nên có file logic và file style riêng đặt gần nhau (ví dụ `UserLogin.tsx` + `UserLogin.css`).
- `App.tsx` chỉ làm root shell/routing, không chứa markup chi tiết của từng màn hình.
- `index.css` chỉ dùng cho reset/base style thật sự dùng chung.
- Dự án dùng React TypeScript, ưu tiên file `.tsx`.

### UI text

- Tất cả text hiển thị trên giao diện phải là tiếng Việt có dấu.
- Text kỹ thuật nội bộ (tên biến, type, className, route path) có thể dùng tiếng Anh theo convention code.

### Icon & Tìm kiếm (Search)

- **Sử dụng Icon**: Nếu dùng icon thì phải dùng của FontAwesome (awesome).
- **Quy tắc Tìm kiếm (Search)**: Tránh lọc/tìm kiếm trực tiếp ngay khi đang gõ (không dùng onkeysearch). Chỉ thực hiện tìm kiếm khi người dùng nhấn Enter hoặc bấm nút "Tìm kiếm".

## Backend

- **Mô hình 3 lớp (3-tier Architecture)**: Luôn tuân thủ mô hình 3 lớp: Controller nhận request và gọi Service, Service xử lý nghiệp vụ/logic và gọi Repository, Repository thực hiện tương tác với Database. Tuyệt đối không viết logic nghiệp vụ trực tiếp trong Controller.
- **Sử dụng Lombok**: Sử dụng các annotation của Lombok (như `@Getter`, `@Setter`, `@Data`, `@RequiredArgsConstructor`) để tự động sinh getter/setter, constructor, loại bỏ boilerplate code thủ công.
