# CHUYÊN ĐỀ 01: TỔNG QUAN DỰ ÁN
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ
### (Digital Museum × Luxury Art Commerce)

---

## 1. GIỚI THIỆU CHUNG

Dự án **Wood Sanctuary** là nền tảng thương mại điện tử chuyên biệt dành cho các tác phẩm đồ gỗ thủ công mỹ nghệ cao cấp (tượng điêu khắc gỗ quý, phù điêu chạm khắc tinh xảo, vật phẩm phong thủy nghệ thuật).

Nền tảng được xây dựng theo định hướng **"Digital Museum × Luxury Art Commerce"**:
- **Trang chủ tích hợp Bảo tàng số (Digital Museum Showcase)**: Tích hợp trải nghiệm không gian triển lãm nghệ thuật số ngay trên Trang chủ thông qua công nghệ cuộn trang cinematic (Scroll-driven Frame Storytelling). Khách hàng khám phá từng thớ gỗ, đường nét chạm trổ và thần thái tác phẩm một cách sống động.
- **Thương mại điện tử Tinh gọn & Trực quan (Art Commerce)**: Đơn giản hóa toàn diện quy trình mua sắm. Khách hàng dễ dàng tìm kiếm theo danh mục/bộ sưu tập (tượng, chạm khắc, chế tác riêng), xem chi tiết tác phẩm, thêm giỏ hàng và tiến hành thanh toán thuận tiện.
- **Tách biệt hoàn toàn Không gian Quản trị (Admin CMS)**: Hệ thống quản trị Strapi CMS độc lập (triển khai tại đường dẫn riêng hoặc subdomain riêng như `cms.woodsanctuary.art` / `web/admin`), tập trung vào thao tác đăng tải, chỉnh sửa thông tin, giá cả, hình ảnh sản phẩm một cách nhanh chóng và dễ dàng.

Phần lớn tác phẩm trên hệ thống là tác phẩm **độc bản (`UNIQUE`)** — mỗi pho tượng chỉ có duy nhất một bản thể trong thực tế, đẽo gọt từ phôi gỗ tự nhiên quý hiếm (trầm hương, trắc, sưa, mun, hoàng đàn). Hệ thống áp dụng cơ chế khóa giữ hàng tạm thời (`Reservation Lock`) trong luồng thanh toán nhằm tránh trùng lặp đơn hàng.

---

## 2. MỤC TIÊU KINH DOANH & KỸ THUẬT

### 2.1 Mục tiêu Kinh doanh
1. **Tôn vinh Giá trị Nghệ thuật Gỗ**: Định vị thương hiệu cao cấp với giao diện trầm ấm, sang trọng, mang lại cảm giác thưởng lãm bảo tàng thực thụ ngay trên Trang chủ.
2. **Kể chuyện Tác phẩm (Storytelling)**: Giúp khách hàng hiểu sâu về loại gỗ, xuất xứ, độ tuổi phôi gỗ và tâm huyết của nghệ nhân qua từng tác phẩm.
3. **Mô hình Bán hàng Trực tiếp & Tư vấn Zalo**:
   - Mua trực tiếp tác phẩm có sẵn thông qua Giỏ hàng & Thanh toán (Chuyển khoản / COD).
   - Đặt chế tác theo yêu cầu: Khách hàng để lại thông tin hoặc kết nối Zalo trực tiếp để đội ngũ CSKH/Nghệ nhân liên hệ tư vấn chuyên sâu.
4. **Quản trị Tinh gọn, Không rườm rà**: Đội ngũ quản trị thao tác trực tiếp trên Strapi CMS để quản lý danh mục tác phẩm, giá cả, mô tả và hình ảnh mà không cần kiến thức kỹ thuật phức tạp hay qua nhiều bước phân quyền rắc rối.

### 2.2 Mục tiêu Kỹ thuật
1. **Kiến trúc Tách biệt (Decoupled Storefront & CMS)**: Frontend hiển thị cho khách hàng xây dựng trên Next.js (App Router), Backend quản trị chạy trên Strapi CMS riêng biệt kết nối PostgreSQL.
2. **Khóa kho Chống xung đột**: Sử dụng Transaction Lock ở mức cơ sở dữ liệu để khóa giữ sản phẩm độc bản khi khách đang thanh toán.
3. **Ngôn ngữ duy nhất 100% Tiếng Việt**: Tối ưu toàn bộ nội dung, trải nghiệm người dùng và SEO theo chuẩn tiếng Việt, không triển khai đa ngôn ngữ phức tạp.
4. **Vận hành Giao hàng Tự chủ**: Khi có đơn hàng mới, hệ thống thông báo đầy đủ thông tin để Quản trị viên tự động liên hệ và sắp xếp phương án vận chuyển/bàn giao chuyên dụng bên ngoài, không cần tích hợp API bên thứ 3 phức tạp vào website.

---

## 3. PHÂN LOẠI ĐỐI TƯỢNG SỬ DỤNG

| Nhóm đối tượng | Vai trò & Mục đích sử dụng | Hành vi chính |
| :--- | :--- | :--- |
| **Khách thưởng lãm & Mua sắm** | Cá nhân đam mê nghệ thuật gỗ, tìm kiếm tượng phong thủy, đồ mỹ nghệ cao cấp. | - Xem triển lãm bảo tàng số trên Trang chủ.<br>- Khám phá danh mục tác phẩm, lọc theo bộ sưu tập/chất liệu.<br>- Đưa tác phẩm vào giỏ hàng, bấm thanh toán tiện lợi.<br>- Liên hệ Zalo CSKH khi cần hỗ trợ tức thì. |
| **Khách muốn đặt chế tác riêng** | Doanh nhân, kiến trúc sư, nhà sưu tầm có nhu cầu làm tượng theo kích thước/phong thủy riêng. | - Điền form thông tin liên hệ đơn giản hoặc bấm nút kết nối Zalo để được tư vấn trực tiếp. |
| **Quản trị viên (Admin)** | Chủ thương hiệu / Đội ngũ vận hành sản phẩm. | - Đăng tải, chỉnh sửa, xóa sản phẩm (ảnh 4K, mô tả, giá niêm yết).<br>- Quản lý danh mục/bộ sưu tập tác phẩm.<br>- Tiếp nhận thông tin đơn hàng và thông tin khách yêu cầu tư vấn. |

---

## 4. PHẠM VI DỰ ÁN (PROJECT SCOPE)

```
                       ┌───────────────────────────────────────────┐
                       │          WOOD SANCTUARY ROADMAP           │
                       └─────────────────────┬─────────────────────┘
                                             │
                ┌─────────────────────────────┴─────────────────────────────┐
                ▼                                                           ▼
     ┌─────────────────────┐                                     ┌─────────────────────┐
     │    PHẠM VI THỰC HIỆN│                                     │     LƯỢC BỎ /       │
     │      (IN-SCOPE)     │                                     │    OUT OF SCOPE     │
     └──────────┬──────────┘                                     └──────────┬──────────┘
                │                                                           │
  ┌─────────────┴─────────────┐                               ┌─────────────┴─────────────┐
  │ - Next.js Storefront (Vi) │                               │ - Đa ngôn ngữ (En/Cn/...) │
  │ - Trang chủ + Bảo tàng số │                               │ - Tích hợp API giao vận   │
  │ - Danh mục SP + Bộ sưu tập│                               │   (GHN, GHTK, ViettelPost)│
  │ - Khóa kho độc bản 15 phút│                               │ - Quy trình đổi trả online│
  │ - Giỏ hàng -> Thanh toán  │                               │ - Nghiệp vụ đặt cọc cồng  │
  │   (Chuyển khoản QR / COD) │                               │   kềnh (deposit logic)    │
  │ - Form gửi thông tin Zalo │                               │ - Phân quyền RBAC đa cấp  │
  │ - Strapi CMS Đăng tải SP  │                               │ - Giấy chứng nhận PDF     │
  └───────────────────────────┘                               └───────────────────────────┘
```

### 4.1 Trong phạm vi triển khai (In-Scope)
1. **Storefront (Next.js - 100% Tiếng Việt)**:
   - Trang chủ tích hợp trải nghiệm Bảo tàng số Cinematic Scroll-driven.
   - Trang danh mục tác phẩm hợp nhất: Tượng phong thủy, Phù điêu, Tác phẩm chạm khắc, Bộ sưu tập nghệ thuật.
   - Trang chi tiết tác phẩm: Hình ảnh độ phân giải cao, câu chuyện nghệ thuật, thông số kích thước, chất gỗ.
   - Giỏ hàng trực quan: Bấm icon giỏ hàng mở Drawer $\rightarrow$ nút "Tiến hành Thanh toán" trực tiếp.
   - Thanh toán đơn giản: Hỗ trợ Chuyển khoản ngân hàng (hiển thị mã QR & nội dung thanh toán) và COD.
   - Form tư vấn chế tác riêng (để lại thông tin) & Nút kết nối Zalo tư vấn 1-1.
2. **Quản trị Strapi CMS (Tách biệt hoàn toàn)**:
   - Quản trị tài khoản admin.
   - Đăng tải sản phẩm mới: Tải ảnh, soạn mô tả câu chuyện, cấu hình giá bán, phân loại bộ sưu tập/chất liệu gỗ.
   - Quản lý & chỉnh sửa sản phẩm hiện có (sửa giá, sửa nội dung, xóa tác phẩm).
   - Tiếp nhận thông tin đơn hàng mới và thông tin khách gửi form tư vấn.

### 4.2 Lược bỏ khỏi hệ thống (Out-of-Scope)
1. **Đa ngôn ngữ**: Không làm đa ngôn ngữ, tập trung hoàn toàn vào tiếng Việt.
2. **Quản lý & Tích hợp Vận chuyển**: Bỏ hoàn toàn API tính phí vận chuyển và quản lý trạng thái giao vận phức tạp. Admin chủ động liên hệ giao hàng khi có đơn.
3. **Quy trình Đổi trả**: Không xây dựng tính năng đổi trả trên web. Các quy định này được đưa vào trang Điều khoản & Câu hỏi thường gặp (FAQ).
4. **Nghiệp vụ Đặt cọc (`Deposit`)**: Bỏ tính năng chia nhỏ cọc 30-50%, thanh toán rõ ràng theo giá trị đơn hàng.
5. **Phân quyền phức tạp (RBAC)**: Bỏ cơ chế chia nhiều vai trò quản trị; CMS là phân hệ quản trị riêng biệt, bảo vệ bằng bảo mật truy cập admin.
6. **Giấy chứng nhận độc bản**: Bỏ tính năng upload/xem PDF giấy chứng nhận độc bản trên trang chi tiết sản phẩm.

---

## 5. ĐIỂM KHÁC BIỆT & GIÁ TRỊ CỐT LÕI

1. **Trải nghiệm Nghệ thuật Liền mạch**: Không phân mảnh người dùng sang các trang riêng biệt, khách vừa vào Trang chủ đã được hòa mình vào không gian triển lãm bảo tàng sống động.
2. **Bảo tồn Di sản Độc bản**: Mỗi tác phẩm độc bản khi bán xong (`SOLD`) vẫn được lưu lại trong mục lưu trữ để tôn vinh bàn tay nghệ nhân và giá trị thương hiệu.
3. **Mua sắm An tâm & Tinh giản**: Khách hàng có thể chốt đơn trực tiếp hoặc dễ dàng trò chuyện qua Zalo với chuyên gia đồ gỗ chỉ bằng 1 nút bấm.
