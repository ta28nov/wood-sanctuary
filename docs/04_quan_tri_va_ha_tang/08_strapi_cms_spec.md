# CHUYÊN ĐỀ 08: STRAPI CMS SPECIFICATION
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. ĐỊNH HƯỚNG QUẢN TRỊ NỘI DUNG (CONTENT STRATEGY)

Hệ thống quản trị **Strapi CMS** được xây dựng theo tiêu chí **tinh gọn, tối ưu thao tác đăng tải sản phẩm và tách biệt hoàn toàn với trang web khách hàng**:
- **Trang quản trị độc lập**: Truy cập thông qua subdomain riêng (ví dụ: `https://cms.woodsanctuary.art` hoặc route `/admin`), được bảo mật bằng tài khoản quản trị trực tiếp, không phụ thuộc và không hiển thị trên giao diện người dùng.
- **Tập trung vào Đăng tải & Quản lý Sản phẩm**: Đội ngũ vận hành chủ yếu thực hiện các tác vụ: Thêm sản phẩm mới, cập nhật giá bán, tải lên hình ảnh 4K, viết mô tả/câu chuyện nghệ thuật, phân loại bộ sưu tập và xóa tác phẩm khi cần.
- **Không phân quyền phức tạp**: Bỏ qua các cấp bậc phân quyền rườm rà (không chia nhiều vai trò RBAC), đơn giản hóa giao diện làm việc cho người quản trị.

---

## 2. CẤU TRÚC CONTENT TYPES TRÊN STRAPI

### 2.1 Collection Type: `Product` (`api::product.product`)
Đối tượng cốt lõi dùng để quản lý toàn bộ tác phẩm trên website.

| Tên trường (Field) | Kiểu dữ liệu (Type) | Cấu hình & Validation | Ý nghĩa sử dụng |
| :--- | :--- | :--- | :--- |
| `name` | Short Text | Required | Tên tác phẩm (VD: Tượng Phật Di Lặc Tháp Vàng) |
| `slug` | UID | Target: `name`, Unique | Đường dẫn URL thân thiện chuẩn SEO |
| `productCode` | Short Text | Unique, Required | Mã sản phẩm nội bộ (VD: `WS-PL-001`) |
| `price` | Decimal | Min: 0 | Giá niêm yết (để trống nếu là giá liên hệ) |
| `category` | Enumeration | `Tuong_Go`, `Phu_Dieu`, `Cham_Khac`, `Phong_Thuy` | Phân loại danh mục chính |
| `status` | Enumeration | `DRAFT`, `AVAILABLE`, `SOLD`, `PRICE_ON_REQUEST` | Trạng thái hiển thị trên web |
| `type` | Enumeration | `UNIQUE`, `STANDARD` | Phân loại Độc bản hoặc Hàng mẫu |
| `material` | Short Text | Required | Loại gỗ (VD: Trầm Hương, Sưa Đỏ, Mun Hoa, Trắc) |
| `woodAge` | Short Text | Optional | Độ tuổi phôi gỗ tự nhiên |
| `origin` | Short Text | Optional | Nguồn gốc xuất xứ phôi gỗ |
| `heightCm` | Decimal | Optional | Chiều cao (cm) |
| `widthCm` | Decimal | Optional | Chiều rộng (cm) |
| `depthCm` | Decimal | Optional | Chiều sâu (cm) |
| `weightKg` | Decimal | Optional | Khối lượng (kg) |
| `description` | Long Text | Optional | Đoạn giới thiệu ngắn |
| `story` | Rich Text (Markdown) | Media rich | Bài viết về câu chuyện nghệ nhân & ý nghĩa tác phẩm |
| `images` | Media | Multiple, Image only | Bộ sưu tập hình ảnh 4K của tác phẩm |
| `collection` | Relation | Many-to-One `Collection` | Bộ sưu tập chứa tác phẩm này |
| `artist` | Relation | Many-to-One `Artist` | Nghệ nhân đẽo gọt tác phẩm |

---

### 2.2 Collection Type: `Collection` (`api::collection.collection`)
Quản lý các bộ sưu tập tác phẩm nghệ thuật (VD: *Bộ Sưu Tập Trầm Hương*, *Tuyệt Tác Gỗ Trắc*).

| Tên trường (Field) | Kiểu dữ liệu | Validation | Ý nghĩa |
| :--- | :--- | :--- | :--- |
| `name` | Short Text | Required | Tên bộ sưu tập |
| `slug` | UID | Target: `name`, Unique | Slug URL bộ sưu tập |
| `description` | Text | Optional | Lời tựa giới thiệu bộ sưu tập |
| `coverImage` | Media | Single, Required | Ảnh bìa đại diện bộ sưu tập |
| `displayOrder` | Integer | Default: 0 | Thứ tự hiển thị ưu tiên |

---

### 2.3 Collection Type: `Order` (`api::order.order`)
Xem và cập nhật đơn hàng khách vừa đặt qua website.

| Tên trường (Field) | Kiểu dữ liệu | Ý nghĩa |
| :--- | :--- | :--- |
| `orderNumber` | Short Text | Mã đơn hàng (VD: `WS-20260819-8921`) |
| `customerName` | Short Text | Tên khách hàng |
| `customerPhone` | Short Text | Số điện thoại nhận hàng |
| `shippingAddress` | Text | Địa chỉ bàn giao tác phẩm |
| `totalAmount` | Decimal | Tổng tiền đơn hàng |
| `paymentMethod` | Enumeration (`BANK_TRANSFER`, `COD`) | Hình thức thanh toán |
| `status` | Enumeration (`PENDING`, `PAID`, `COMPLETED`, `CANCELLED`) | Trạng thái đơn hàng để Admin đổi nấc xử lý |
| `customerNote` | Text | Ghi chú của khách hàng |

---

### 2.4 Collection Type: `CustomInquiry` (`api::custom-inquiry.custom-inquiry`)
Tiếp nhận thông tin khách hàng để lại yêu cầu tư vấn đẽo gọt tượng riêng qua Zalo.

| Tên trường (Field) | Kiểu dữ liệu | Ý nghĩa |
| :--- | :--- | :--- |
| `contactName` | Short Text | Tên khách liên hệ |
| `phone` | Short Text | Số điện thoại |
| `zaloNumber` | Short Text | Số Zalo để admin chủ động kết bạn tư vấn |
| `woodPreference` | Short Text | Loại gỗ khách mong muốn |
| `descriptionOfRequest` | Text | Nội dung yêu cầu chi tiết của khách |
| `status` | Enumeration (`NEW`, `CONTACTED`, `DONE`) | Đánh dấu tình trạng đã gọi/chat Zalo hay chưa |

---

## 3. QUẢN TRỊ MEDIA & HÌNH ẢNH (MEDIA LIBRARY)

- **Tối ưu tự động**: Khi Admin tải ảnh tác phẩm chất lượng cao (PNG/JPEG) lên Strapi, hệ thống tự động sinh các phiên bản ảnh chuẩn WebP nén không giảm chất lượng với các kích thước: Thumbnail (300px), Medium (750px), Large (1500px) và Full Size.
- **Lưu trữ độc lập**: Toàn bộ tài nguyên media được lưu trữ trên Cloud Storage (Cloudflare R2 / S3) kết nối CDN giúp tải ảnh cực nhanh trên Storefront.
