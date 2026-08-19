# CHUYÊN ĐỀ 02: QUY TẮC NGHIỆP VỤ (BUSINESS RULES)
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. QUY TẮC PHÂN LOẠI & TRẠNG THÁI SẢN PHẨM

### 1.1 Phân loại Sản phẩm (Product Types)
Hệ thống quản lý toàn bộ tác phẩm trên cùng một danh mục thống nhất, phân loại thành 2 nhóm chính:

1. **`UNIQUE` (Tác phẩm Độc bản)**:
   - Tồn kho luôn bằng **1** (`stock = 1`).
   - Mỗi pho tượng/phù điêu có vân gỗ, thế gỗ và dáng thế đẽo gọt duy nhất, không thể tạo ra bản sao giống hệt.
   - Áp dụng cơ chế khóa giữ hàng (`Reservation Lock`) trong luồng thanh toán (15 phút).
2. **`STANDARD` / `ART_PIECE` (Tác phẩm Thủ công theo mẫu)**:
   - Tác phẩm có thể chế tác theo dáng mẫu chuẩn.
   - Số lượng tồn kho quản lý theo số thực tế có sẵn trong xưởng (`stock >= 1`).

### 1.2 Vòng đời Trạng thái Sản phẩm (Product Status Lifecycle)

```
 ┌──────────┐     Publish      ┌───────────┐     Khách Checkout    ┌───────────┐
 │  DRAFT   │ ───────────────► │ AVAILABLE │ ────────────────────► │ RESERVED  │
 └──────────┘                  └─────┬─────┘                       └─────┬─────┘
                                     │                                   │
                                Admin│Ẩn/Xóa                             │Thanh toán
                                     ▼                                   │Thành công
                               ┌───────────┐                             ▼
                               │ ARCHIVED  │                       ┌───────────┐
                               └───────────┘                       │   SOLD    │
                                                                   └───────────┘
```

| Trạng thái | Ý nghĩa nghiệp vụ | Hiển thị trên Storefront |
| :--- | :--- | :--- |
| **`DRAFT`** | Bản nháp đang biên tập thông tin trong CMS. | Không hiển thị trên Storefront. |
| **`AVAILABLE`** | Tác phẩm đang trưng bày và sẵn sàng bán. | Hiển thị nút **"Thêm vào giỏ hàng"** / **"Đặt mua ngay"**. |
| **`RESERVED`** | Tác phẩm đang có khách hàng tiến hành thanh toán (giữ kho 15 phút). | Hiển thị badge **"Đang có người đặt"** (Khách khác tạm thời không checkout được). |
| **`SOLD`** | Tác phẩm đã bán thành công. | Hiển thị nhãn **"Đã bán - Thuộc về nhà sưu tầm"** (Vẫn xem được ảnh & câu chuyện). |
| **`PRICE_ON_REQUEST`** | Tác phẩm đặc biệt giá trị lớn. | Ẩn giá, hiển thị nút **"Liên hệ tư vấn Zalo"**. |
| **`ARCHIVED`** | Tác phẩm tạm ẩn khỏi danh mục. | Ẩn hoàn toàn khỏi Storefront. |

---

## 2. QUY TẮC KHÓA GIỮ HÀNG ĐỘC BẢN (RESERVATION LOCK)

### 2.1 Nguyên tắc Giữ kho
1. **Thêm vào giỏ hàng (`Add to Cart`) KHÔNG khóa kho**:
   - Khách đưa sản phẩm vào giỏ chỉ để tạo danh sách xem trước. Không khóa kho ở bước này để tránh hiện tượng giữ hàng ảo làm nghẽn kho.
2. **Khóa kho tự động khi tạo Đơn hàng ở bước Checkout**:
   - Khi khách hàng nhấn **"Tiến hành Thanh toán"** và gửi đơn hàng, hệ thống chuyển sản phẩm độc bản (`UNIQUE`) từ `AVAILABLE` sang `RESERVED`.
3. **Thời hạn giữ hàng (`Reservation TTL = 15 phút`)**:
   - Màn hình thanh toán hiển thị đồng hồ đếm ngược 15:00 phút để khách thực hiện chuyển khoản hoặc xác nhận đơn COD.
   - Nếu quá 15 phút mà đơn chưa được thanh toán/xác nhận: Job tự động chuyển đơn sang `CANCELLED` và trả sản phẩm về `AVAILABLE` cho người khác mua.

### 2.2 Xử lý Tranh chấp Đặt hàng Đồng thời (Concurrency Control)
Khi nhiều khách cùng mở trang chi tiết một pho tượng độc bản và cùng bấm thanh toán tại một thời điểm:
- Giao dịch nào tới cơ sở dữ liệu trước sẽ chiếm được khóa dòng (**Row Lock `SELECT ... FOR UPDATE`**).
- Giao dịch thắng: Tạo đơn hàng thành công, đổi trạng thái sản phẩm sang `RESERVED`.
- Giao dịch sau: Nhận thông báo lỗi HTTP `409 Conflict`: *"Tác phẩm nghệ thuật này vừa có khách hàng khác tiến hành đặt mua trước ít giây. Vui lòng chọn tác phẩm khác hoặc liên hệ qua Zalo để được hỗ trợ."*

---

## 3. QUY TẮC ĐƠN HÀNG & THANH TOÁN (ORDER & PAYMENT RULES)

### 3.1 Tinh gọn Trạng thái Đơn hàng (Order Status)
Hệ thống sử dụng **1 trường trạng thái duy nhất (`status`)** gồm 4 trạng thái rõ ràng, dễ hiểu:

```
                  ┌──────────────────────────────────────────┐
                  │           ORDER STATUS STATES            │
                  └────────────────────┬─────────────────────┘
                                       │
            ┌──────────────────────────┼──────────────────────────┐
            ▼                          ▼                          ▼
      ┌───────────┐              ┌───────────┐              ┌───────────┐
      │  PENDING  │ ───────────► │   PAID    │ ───────────► │ COMPLETED │
      └─────┬─────┘              └───────────┘              └───────────┘
            │
            ▼
      ┌───────────┐
      │ CANCELLED │
      └───────────┘
```

1. **`PENDING` (Chờ xử lý / Chờ thanh toán)**:
   - Đơn hàng mới tạo. Khách đang thực hiện chuyển khoản ngân hàng hoặc chờ Admin gọi điện xác nhận đơn COD.
2. **`PAID` (Đã thanh toán / Đã xác nhận)**:
   - Khách đã chuyển khoản thành công hoặc Admin đã gọi điện xác nhận đơn hàng COD.
   - Sản phẩm độc bản được chuyển sang trạng thái `SOLD`.
3. **`COMPLETED` (Đã hoàn tất)**:
   - Admin đã hoàn tất việc đóng gói, bàn giao tác phẩm tận tay khách hàng.
4. **`CANCELLED` (Đã hủy)**:
   - Khách hủy đơn, hoặc hết hạn 15 phút giữ hàng mà chưa thanh toán. Sản phẩm độc bản tự động mở lại trạng thái `AVAILABLE`.

### 3.2 Phương thức Thanh toán
- **Chuyển khoản Ngân hàng (Bank Transfer / QR Code)**: Hiển thị thông tin tài khoản ngân hàng, mã QR VietQR kèm cú pháp chuyển khoản tự động (Mã đơn + SĐT).
- **COD (Thanh toán khi nhận hàng)**: Áp dụng cho các đơn hàng nhận thanh toán trực tiếp khi giao nhận.
- **Hỗ trợ CSKH qua Zalo**: Trong quá trình đặt hàng hoặc thanh toán, nếu có bất kỳ thắc mắc nào, khách hàng có thể bấm nút Zalo để trò chuyện trực tiếp với nhân viên hỗ trợ.

---

## 4. QUY TẮC ĐẶT CHẾ TÁC RIÊNG (CUSTOM SCULPTURE INQUIRY)

Để tối ưu trải nghiệm và không làm phức tạp hóa hệ thống website:
1. **Form thông tin đơn giản**:
   - Khách hàng điền thông tin cơ bản: **Họ tên**, **Số điện thoại / Zalo**, **Nhu cầu mong muốn** (loại gỗ, kích thước dự kiến, mẫu tượng phong thủy) hoặc gửi hình ảnh tham khảo.
   - Khách hàng cũng có thể chọn bấm nút **"Chat Zalo ngay"** để kết nối trực tiếp với nghệ nhân/CSKH.
2. **Quy trình xử lý của Admin**:
   - Hệ thống lưu thông tin vào danh sách yêu cầu tư vấn (`custom_inquiries`).
   - Admin tiếp nhận thông tin, chủ động kết bạn Zalo hoặc gọi điện để tư vấn dáng gỗ, gửi ảnh phôi gỗ thực tế và báo giá chi tiết trực tiếp cho khách hàng.

---

## 5. VẬN CHUYỂN & ĐIỀU KHOẢN ĐỔI TRẢ (SHIPPING & POLICIES)

### 5.1 Xử lý Vận chuyển & Giao nhận
- Khi nhận được đơn hàng trên hệ thống, **Admin sẽ tự động liên hệ và sắp xếp toàn bộ việc vận chuyển** (xe chuyên dụng, đóng kiện gỗ bảo vệ tác phẩm, bảo hiểm vận chuyển).
- Hệ thống website không cần tích hợp API đơn vị vận chuyển bên ngoài hay hiển thị các trạng thái giao hàng rườm rà.

### 5.2 Chính sách Đổi trả & Bảo hành
- Toàn bộ quy tắc về đồng kiểm khi nhận hàng, bảo hành chất gỗ và chính sách xử lý sự cố được trình bày rõ ràng dưới dạng nội dung văn bản trên trang **Điều khoản & FAQ** của website, không xây dựng module xử lý đổi trả phức tạp trên hệ thống.
