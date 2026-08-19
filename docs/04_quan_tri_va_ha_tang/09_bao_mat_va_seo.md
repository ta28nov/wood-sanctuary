# CHUYÊN ĐỀ 09: BẢO MẬT & TỐI ƯU SEO (SECURITY & SEO SYSTEM)
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. BẢO MẬT HỆ THỐNG & TÁCH BIỆT QUẢN TRỊ

### 1.1 Tách biệt Khu vực Quản trị (Admin Isolation)
- **Không gian độc lập**: Trang quản trị Strapi CMS được cấu hình trên subdomain riêng (`https://cms.woodsanctuary.art`) hoặc bảo vệ qua reverse-proxy riêng biệt. Khách hàng thông thường khi duyệt web Storefront hoàn toàn không thấy và không thể truy cập các đường dẫn quản trị.
- **Bảo vệ bằng Tường lửa & Rate Limiting**: Subdomain quản trị được bật chế độ chống tấn công Brute-force qua Cloudflare WAF, giới hạn số lần thử mật khẩu và chỉ cho phép IP quản trị truy cập nếu cần thiết.

### 1.2 An toàn Giao dịch & Chống Xung đột Tồn kho Độc bản
- Toàn bộ thao tác tạo đơn hàng và khóa kho sản phẩm độc bản (`UNIQUE`) được bao bọc trong một **PostgreSQL Database Transaction** với cơ chế khóa cấp dòng `SELECT ... FOR UPDATE`.
- Ngăn chặn hoàn toàn hiện tượng 2 khách cùng lúc đặt mua một pho tượng duy nhất.
- Request payload phía client được kiểm tra tính hợp lệ bằng thư viện **Zod Schema Validation**:

```typescript
import { z } from "zod";

export const CreateOrderSchema = z.object({
  customerName: z.string().min(2, "Vui lòng nhập họ và tên."),
  customerPhone: z.string().regex(/^(0[3|5|7|8|9])+([0-9]{8})$/, "Số điện thoại không hợp lệ."),
  customerEmail: z.string().email().optional().or(z.literal("")),
  shippingAddress: z.string().min(5, "Vui lòng nhập đầy đủ địa chỉ nhận hàng."),
  productId: z.string().uuid("Product ID không hợp lệ."),
  paymentMethod: z.enum(["BANK_TRANSFER", "COD"]),
});
```

---

## 2. CHIẾN LƯỢC TỐI ƯU SEO TIẾNG VIỆT

Hệ thống được tối ưu hóa toàn diện cho các từ khóa tìm kiếm tiếng Việt về đồ gỗ phong thủy và nghệ thuật điêu khắc:

### 2.1 Cấu trúc Dữ liệu Chuẩn hóa (Schema.org JSON-LD)
Trang chi tiết sản phẩm tự động nhúng mã JSON-LD chuẩn `Schema.org/Product` để Google nhận diện sản phẩm và hiển thị thông tin giá bán, tình trạng còn hàng:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Tượng Phật Di Lặc Tháp Vàng",
  "image": ["https://cdn.woodsanctuary.art/products/pl-001-hero.jpg"],
  "description": "Tác phẩm đẽo gọt nguyên khối từ phôi Trầm Hương Khánh Hòa 80 năm tuổi.",
  "sku": "WS-PL-001",
  "brand": {
    "@type": "Brand",
    "name": "Wood Sanctuary"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://woodsanctuary.art/products/tuong-phat-di-lac-go-tram-huong",
    "priceCurrency": "VND",
    "price": "125000000",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  }
}
</script>
```

### 2.2 Quy chuẩn Metadata & Open Graph Tiếng Việt
- **Tiêu đề trang (Meta Title)**: `[Tên Tác Phẩm] - [Loại Gỗ] Cao Cấp | Wood Sanctuary`
- **Mô tả ngắn (Meta Description)**: Tóm tắt 150 ký tự về chất gỗ quý, kích thước và ý nghĩa nghệ thuật phong thủy.
- **Open Graph**: Tự động hiển thị ảnh bìa 1200×630px khi gửi link sản phẩm qua Zalo, Messenger hoặc Facebook.

---

## 3. CHỈ SỐ CORE WEB VITALS & TỐI ƯU TRẢI NGHIỆM

| Chỉ số | Mục tiêu | Phương pháp Tối ưu |
| :--- | :--- | :--- |
| **LCP (Largest Contentful Paint)** | `< 2.0s` | Sử dụng ảnh WebP nén cao cấp, tải ưu tiên (`priority`) cho ảnh Hero Trang chủ. |
| **FID / INP (Độ phản hồi tương tác)** | `< 100ms` | Tối ưu mã nguồn JavaScript nhẹ, không chặn luồng xử lý chính. |
| **CLS (Độ ổn định bố cục)** | `= 0.00` | Khai báo tỷ lệ khung hình cố định (`aspect-ratio`) cho toàn bộ hình ảnh và Canvas Bảo tàng số. |
