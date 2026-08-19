# CHUYÊN ĐỀ 06: THIẾT KẾ UI/UX & DESIGN TOKENS
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. ĐỊNH HƯỚNG THẨM MỸ (DESIGN CONCEPT)

Giao diện **Wood Sanctuary** được thiết kế theo phong cách **"Digital Museum × Luxury Art Commerce"**:
- **Không gian Trầm ấm & Sang trọng**: Sử dụng tông màu than trầm tự nhiên kết hợp ánh vàng đồng (Brass Gold), tạo chiều sâu thị giác làm nổi bật thớ gỗ quý và thần thái của từng pho tượng.
- **Tập trung vào Hình ảnh & Chi tiết**: Bố cục thoáng đãng, hình ảnh độ phân giải cao giúp khách hàng thưởng lãm trọn vẹn từng đường đục đẽo tinh xảo của nghệ nhân.
- **Thao tác Tinh giản**: Người mua dễ dàng duyệt sản phẩm, thêm vào giỏ hàng, thanh toán hoặc bấm nút kết nối Zalo để được chuyên gia tư vấn ngay lập tức.

---

## 2. HỆ THỐNG DESIGN TOKENS (COLOR & TYPOGRAPHY)

### 2.1 Bảng Màu Mã Hóa (Color Palette)

| Token Name | Mã Hex | Mục đích sử dụng |
| :--- | :--- | :--- |
| `--bg-main` | `#0B0F17` | Nền chính toàn website (Than trầm) |
| `--bg-card` | `#111827` | Nền khối sản phẩm & khung thông tin |
| `--color-gold` | `#C5A059` | Màu điểm nhấn vàng đồng (Brass Gold), viền nút CTA |
| `--text-main` | `#F9FAFB` | Màu chữ tiêu đề chính |
| `--text-sub` | `#9CA3AF` | Màu chữ mô tả và thông số kỹ thuật |
| `--badge-unique` | `#D97706` | Nhãn tác phẩm độc bản |
| `--badge-sold` | `#6B7280` | Nhãn tác phẩm đã bán |

```css
/* Design Tokens mẫu trong CSS */
:root {
  --bg-primary: #0b0f17;
  --bg-surface: #111827;
  --bg-surface-hover: #1f2937;
  
  --text-primary: #f9fafb;
  --text-secondary: #9ca3af;
  --color-gold: #c5a059;
  --color-gold-hover: #d4af37;

  --font-heading: 'Cinzel', 'Playfair Display', serif;
  --font-body: 'Inter', system-ui, sans-serif;
}
```

---

## 3. MÔ HÌNH WIREFRAME GIAO DIỆN CHÍNH (ASCII WIREFRAMES)

### 3.1 Trang Chủ Tích Hợp Bảo Tàng Số (Homepage Layout)

```
┌─────────────────────────────────────────────────────────────────────────┐
│ [LOGO WOOD SANCTUARY]     TRANG CHỦ   TÁC PHẨM   CHẾ TÁC RIÊNG   🛒 (0) │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│                    HERO SECTION: NGHỆ THUẬT GỖ QUÝ                      │
│            "Nơi hội tụ những tác phẩm điêu khắc độc bản đỉnh cao"        │
│                         [ KHÁM PHÁ BẢO TÀNG SỐ ↓ ]                      │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│        🏛️ DIGITAL MUSEUM SCROLL EXPERIENCE (GSAP + CANVAS)              │
│   (Khách cuộn chuột -> Video 3D chuyển động đưa vào không gian bảo tàng) │
│                                                                         │
│   ┌─────────────────────────────────────────────────────────────────┐   │
│   │ CẢNH 1: TƯỢNG PHẬT DI LẶC GỖ TRẦM                               │   │
│   │ Đẽo gọt nguyên khối từ phôi Trầm Khánh Hòa 80 năm tuổi          │   │
│   │ [ Xem Chi Tiết Tác Phẩm ]                                       │   │
│   └─────────────────────────────────────────────────────────────────┘   │
│                                                                         │
├─────────────────────────────────────────────────────────────────────────┤
│ 🏺 BỘ SƯU TẬP TIÊU BIỂU:                                                │
│ [ Bộ Sưu Tập Trầm Hương ]   [ Tượng Phong Thủy ]   [ Phù Điêu Độc Bản ] │
├─────────────────────────────────────────────────────────────────────────┤
│ 🪵 TÁC PHẨM MỚI NHẤT:                                                   │
│ ┌──────────────────────┐  ┌──────────────────────┐  ┌─────────────────┐ │
│ │ [ Ảnh Tác Phẩm #01 ] │  │ [ Ảnh Tác Phẩm #02 ] │  │ [ Ảnh SP #03 ]  │ │
│ │ Tượng Phật Di Lặc    │  │ Tượng Quan Công Trắc │  │ Đạt Ma Sư Tổ    │ │
│ │ Giá: 125.000.000 đ   │  │ Giá: 85.000.000 đ    │  │ Giá: Liên hệ    │ │
│ │ [ Thêm Giỏ ] [Mua]   │  │ [ Thêm Giỏ ] [Mua]   │  │ [ Tư Vấn Zalo ] │ │
│ └──────────────────────┘  └──────────────────────┘  └─────────────────┘ │
└─────────────────────────────────────────────────────────────────────────┘
```

---

### 3.2 Trang Chi Tiết Tác Phẩm (Product Detail Layout)

```
┌─────────────────────────────────────────────────────────────────────────┐
│ BREADCRUMB: Trang chủ / Tác phẩm / Tượng Phật Di Lặc Tháp Vàng           │
├─────────────────────────────────────────┬───────────────────────────────┤
│                                         │ TƯỢNG PHẬT DI LẶC THÁP VÀNG   │
│                                         │ Mã SP: WS-PL-001               │
│                                         │ [ BADGE: TÁC PHẨM ĐỘC BẢN ]   │
│                                         │                               │
│           THƯ VIỆN ẢNH 4K               │ GIÁ NIÊM YẾT: 125.000.000 VNĐ │
│       (Xem chi tiết thớ gỗ)             │ ───────────────────────────── │
│                                         │ 🌳 CHẤT LIỆU: Gỗ Trầm Hương   │
│                                         │ ⏳ ĐỘ TUỔI: Tự nhiên > 80 năm │
│                                         │ 📍 XUẤT XỨ: Rừng Khánh Hòa    │
│                                         │ 📏 KÍCH THƯỚC: 85 × 45 × 38 cm│
│                                         │ ⚖️ TRỌNG LƯỢNG: 24.5 kg       │
│                                         │ ───────────────────────────── │
│ [ Ảnh 1 ] [ Ảnh 2 ] [ Video xoay 360 ]  │ [ 🛒 THÊM VÀO GIỎ HÀNG ]      │
│                                         │ [ ⚡ ĐẶT MUA & THANH TOÁN ]   │
│                                         │ [ 💬 TƯ VẤN TRỰC TIẾP QUA ZALO]│
├─────────────────────────────────────────┴───────────────────────────────┤
│ 📜 CÂU CHUYỆN NGHỆ THUẬT & Ý NGHĨA PHONG THỦY:                          │
│ "Tác phẩm được đẽo gọt tỉ mỉ trong suốt 300 giờ bởi bàn tay nghệ nhân..."│
└─────────────────────────────────────────────────────────────────────────┘
```

---

### 3.3 Giỏ Hàng Drawer & Nút Thanh Toán (Cart Sheet)

```
                                               ┌────────────────────────┐
                                               │ GIỎ HÀNG CỦA BẠN     ❌│
                                               ├────────────────────────┤
                                               │ 🪵 Tượng Phật Di Lặc   │
                                               │    Mã: WS-PL-001       │
                                               │    Số lượng: 1 (Độc bản)│
                                               │    Giá: 125.000.000 đ  │
                                               │    [ 🗑️ Xóa ]           │
                                               ├────────────────────────┤
                                               │ TỔNG CỘNG: 125.000.000đ│
                                               │ (Giao hàng tận nơi)    │
                                               │                        │
                                               │ [ TIẾN HÀNH THANH TOÁN]│
                                               │ [ 💬 Hỏi qua Zalo ]    │
                                               └────────────────────────┘
```
