# CHUYÊN ĐỀ 04: ĐẶC TẢ HỆ THỐNG API (API SPECIFICATION)
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. NGUYÊN TẮC THIẾT KẾ API

- **Chuẩn giao tiếp**: RESTful JSON API (`Content-Type: application/json`).
- **Base URL Storefront**: `https://woodsanctuary.art/api/v1`
- **Base URL Admin CMS**: `https://cms.woodsanctuary.art/api` (hoặc `/api/admin` được bảo vệ độc lập).
- **Ngôn ngữ dữ liệu**: 100% Tiếng Việt UTF-8.
- **Hai luồng API trọng tâm**:
  1. **Luồng Quản trị Sản phẩm (Admin CRUD)**: Đảm bảo admin có thể thêm mới, cập nhật giá, hình ảnh, mô tả và xóa sản phẩm dễ dàng.
  2. **Luồng Thanh toán & Đặt hàng (Storefront Checkout)**: Đảm bảo khách hàng đặt mua mượt mà, hỗ trợ Chuyển khoản QR và COD, áp dụng khóa kho chống tranh chấp cho sản phẩm độc bản.

---

## 2. BẢNG DANH SÁCH ENDPOINTS CỐT LÕI

### 2.1 Luồng 1: API Quản trị Sản phẩm (Admin Backoffice)

| Method | Endpoint | Quyền hạn | Mục đích chức năng |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/products` | Admin | Lấy danh sách sản phẩm quản trị (kèm filter trạng thái `DRAFT`/`AVAILABLE`/`SOLD`, tìm kiếm tên, phân trang). |
| `POST` | `/api/admin/products` | Admin | **Thêm mới tác phẩm**: Tên, mô tả, câu chuyện, giá bán, ảnh, phân loại danh mục & bộ sưu tập. |
| `GET` | `/api/admin/products/:id` | Admin | Lấy thông tin chi tiết một sản phẩm để hiển thị lên form chỉnh sửa. |
| `PUT` | `/api/admin/products/:id` | Admin | **Cập nhật tác phẩm**: Sửa giá bán, đổi trạng thái, cập nhật bài viết mô tả hoặc thay đổi hình ảnh. |
| `DELETE` | `/api/admin/products/:id` | Admin | **Xóa tác phẩm** khỏi cơ sở dữ liệu. |
| `POST` | `/api/admin/upload` | Admin | Upload một hoặc nhiều hình ảnh tác phẩm độ phân giải cao lên CDN. |
| `GET` | `/api/admin/orders` | Admin | Danh sách đơn hàng mới cần xử lý, lọc theo trạng thái (`PENDING`, `PAID`, `COMPLETED`, `CANCELLED`). |
| `PUT` | `/api/admin/orders/:id/status` | Admin | Cập nhật trạng thái đơn hàng (Ví dụ: Chuyển sang `PAID` sau khi nhận tiền, hoặc `COMPLETED` khi đã giao xong). |
| `GET` | `/api/admin/inquiries` | Admin | Danh sách khách hàng để lại thông tin cần tư vấn đẽo gọt tượng riêng qua Zalo. |

### 2.2 Luồng 2: API Phục vụ Storefront & Thanh toán (Client Public)

| Method | Endpoint | Quyền hạn | Mục đích chức năng |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/products` | Public | Lấy danh sách sản phẩm hiển thị trên website (lọc theo `category`, `collection`, `material`, `price_min`, `price_max`). |
| `GET` | `/api/v1/products/:slug` | Public | Lấy chi tiết tác phẩm theo slug (ảnh 4K, thông số kích thước, chất gỗ, câu chuyện nghệ thuật). |
| `GET` | `/api/v1/collections` | Public | Danh sách các bộ sưu tập tác phẩm nghệ thuật. |
| `GET` | `/api/v1/museum-scenes` | Public | Dữ liệu các cảnh triển lãm bảo tàng số tích hợp trên Trang chủ. |
| `POST` | `/api/v1/orders` | Public | **Khởi tạo Đơn hàng**: Khóa giữ kho sản phẩm độc bản 15 phút, trả về mã đơn hàng & thông tin thanh toán VietQR / COD. |
| `GET` | `/api/v1/orders/:orderNumber` | Public | Tra cứu tiến độ đơn hàng bằng mã đơn và SĐT đặt hàng. |
| `POST` | `/api/v1/payments/proof` | Public | Khách upload ảnh chụp bill chuyển khoản ngân hàng. |
| `POST` | `/api/v1/inquiries` | Public | Gửi form thông tin yêu cầu tư vấn đặt làm tượng riêng / kết nối Zalo. |

---

## 3. CHI TIẾT CÁC PAYLOAD CỐT LÕI

### 3.1 Luồng Quản trị: Thêm / Sửa Sản phẩm (`POST` / `PUT /api/admin/products`)

#### Request Payload:
```json
{
  "productCode": "WS-PL-001",
  "name": "Tượng Phật Di Lặc Tháp Vàng",
  "slug": "tuong-phat-di-lac-go-tram-huong",
  "category": "Tượng Gỗ Phong Thủy",
  "collectionId": "b1122334-4455-6677-8899-aabbccddeeff",
  "type": "UNIQUE",
  "status": "AVAILABLE",
  "price": 125000000,
  "stock": 1,
  "material": "Gỗ Trầm Hương",
  "woodAge": "Rừng tự nhiên > 80 năm",
  "origin": "Khánh Hòa",
  "heightCm": 85.0,
  "widthCm": 45.0,
  "depthCm": 38.0,
  "weightKg": 24.5,
  "description": "Tác phẩm đẽo gọt nguyên khối từ phôi Trầm Hương tự nhiên tích tụ linh khí đất trời.",
  "story": "## Hành trình 300 giờ đẽo gọt\nBức tượng được nghệ nhân dày công phác thảo...",
  "images": [
    { "url": "https://cdn.woodsanctuary.art/products/pl-001-hero.jpg", "alt": "Chính diện Tượng Phật Di Lặc", "isHero": true },
    { "url": "https://cdn.woodsanctuary.art/products/pl-001-detail.jpg", "alt": "Cận cảnh vân gỗ trầm", "isHero": false }
  ]
}
```

#### Response Payload (200 OK / 201 Created):
```json
{
  "success": true,
  "message": "Cập nhật sản phẩm thành công",
  "data": {
    "id": "c7a8b412-581d-4f11-9a72-1200fa881b40",
    "productCode": "WS-PL-001",
    "name": "Tượng Phật Di Lặc Tháp Vàng",
    "slug": "tuong-phat-di-lac-go-tram-huong",
    "status": "AVAILABLE",
    "price": 125000000,
    "updatedAt": "2026-08-19T20:15:00Z"
  }
}
```

---

### 3.2 Luồng Thanh toán: Khởi tạo Đơn hàng (`POST /api/v1/orders`)

#### Request Payload:
```json
{
  "customerName": "Nguyễn Văn An",
  "customerPhone": "0988123456",
  "customerEmail": "an.nguyen@gmail.com",
  "shippingAddress": "Số 18 Đường Trần Phú, Phường Điện Biên, Quận Ba Đình, Hà Nội",
  "customerNote": "Bọc xốp kỹ kiện gỗ giúp tôi.",
  "productId": "c7a8b412-581d-4f11-9a72-1200fa881b40",
  "paymentMethod": "BANK_TRANSFER"
}
```

#### Response Payload (201 Created):
```json
{
  "success": true,
  "data": {
    "orderNumber": "WS-20260819-8921",
    "customerName": "Nguyễn Văn An",
    "totalAmount": 125000000,
    "paymentMethod": "BANK_TRANSFER",
    "status": "PENDING",
    "reservationExpiresAt": "2026-08-19T20:30:00Z",
    "expiresInSeconds": 900,
    "bankTransferInfo": {
      "bankName": "Ngân hàng TMCP Quân Đội (MBBank)",
      "accountNumber": "8888999999",
      "accountHolder": "WOOD SANCTUARY ART",
      "transferContent": "WS-20260819-8921 0988123456",
      "qrCodeUrl": "https://img.vietqr.io/image/MB-8888999999-compact2.png?amount=125000000&addInfo=WS-20260819-8921%200988123456&accountName=WOOD%20SANCTUARY%20ART"
    },
    "zaloSupportUrl": "https://zalo.me/0988123456"
  }
}
```

---

### 3.3 Gửi Yêu cầu Tư vấn Đặt Tượng Riêng qua Zalo (`POST /api/v1/inquiries`)

#### Request Payload:
```json
{
  "contactName": "Trần Bích Thủy",
  "phone": "0912345678",
  "zaloNumber": "0912345678",
  "woodPreference": "Gỗ Mun Hoa",
  "descriptionOfRequest": "Tôi muốn đẽo gọt tượng Quan Công cưỡi rồng cao 1m2 để phòng khách biệt thự."
}
```

#### Response Payload (201 Created):
```json
{
  "success": true,
  "message": "Đã tiếp nhận yêu cầu! Nghệ nhân và CSKH Wood Sanctuary sẽ liên hệ tư vấn qua Zalo trong vòng 15 phút.",
  "data": {
    "inquiryId": "f2233445-6677-8899-0011-223344556677",
    "zaloSupport": "https://zalo.me/0988123456"
  }
}
```

---

## 4. XỬ LÝ MÃ LỖI CHUẨN HÓA

| HTTP Code | Error Code | Ý nghĩa | Xử lý trên Giao diện |
| :--- | :--- | :--- | :--- |
| `400 Bad Request` | `VALIDATION_ERROR` | Thiếu số điện thoại hoặc tên người nhận. | Báo đỏ trực tiếp ô nhập liệu bị thiếu. |
| `409 Conflict` | `PRODUCT_RESERVED` | Tác phẩm độc bản vừa có khách khác đặt trước. | Hiển thị thông báo: *"Tác phẩm đã có người đặt, vui lòng chọn tác phẩm khác hoặc nhắn tin Zalo để được tư vấn tương tự."* |
| `404 Not Found` | `NOT_FOUND` | Không tìm thấy sản phẩm hoặc đơn hàng. | Chuyển hướng về trang danh mục tác phẩm. |
| `500 Server Error` | `SERVER_ERROR` | Lỗi máy chủ hoặc database. | Hiển thị thông báo thử lại hoặc gọi hotline. |
