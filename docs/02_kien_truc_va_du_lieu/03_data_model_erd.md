# CHUYÊN ĐỀ 03: MÔ HÌNH DỮ LIỆU & ERD (DATABASE SCHEMA)
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. SƠ ĐỒ QUAN HỆ THỰC THỂ (ERD DIAGRAM)

Cơ sở dữ liệu được thiết kế trên **PostgreSQL 15+**, sử dụng UUID v4 cho các khóa chính. Mô hình được tinh giản tối đa, loại bỏ các bảng trung gian không cần thiết để tối ưu tốc độ truy vấn và dễ bảo trì.

```mermaid
erDiagram
    ARTIST ||--o{ PRODUCT : "chế tác"
    COLLECTION ||--o{ PRODUCT : "chứa"
    
    PRODUCT ||--o{ CART_ITEM : "nằm trong"
    CART ||--|{ CART_ITEM : "chứa"
    CUSTOMER ||--o| CART : "sở hữu"
    
    CUSTOMER ||--o{ ORDER : "đặt"
    ORDER ||--|{ ORDER_ITEM : "gồm"
    PRODUCT ||--o{ ORDER_ITEM : "được mua"
    ORDER ||--o| PAYMENT : "thanh toán"
    
    MUSEUM_SCENE ||--o| PRODUCT : "giới thiệu"
```

---

## 2. BẢNG CHI TIẾT CÁC THỰC THỂ (TABLE SCHEMAS)

### 2.1 Bảng `products` (Tác phẩm / Sản phẩm)
Lưu trữ thông tin chi tiết của từng tác phẩm đồ gỗ nghệ thuật.

```sql
CREATE TYPE product_type AS ENUM ('UNIQUE', 'STANDARD');
CREATE TYPE product_status AS ENUM ('DRAFT', 'AVAILABLE', 'RESERVED', 'SOLD', 'PRICE_ON_REQUEST', 'ARCHIVED');

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    story TEXT, -- Bài viết RichText/Markdown giới thiệu câu chuyện nghệ thuật & phôi gỗ
    type product_type NOT NULL DEFAULT 'UNIQUE',
    status product_status NOT NULL DEFAULT 'DRAFT',
    price NUMERIC(15, 2), -- Nullable nếu là PRICE_ON_REQUEST
    stock INT NOT NULL DEFAULT 1, -- Luôn = 1 đối với tác phẩm UNIQUE
    
    -- Phân loại & Danh mục chung
    category VARCHAR(100) NOT NULL DEFAULT 'Tượng Gỗ', -- Ví dụ: Tượng Gỗ, Phù Điêu, Chạm Khắc, Vật Phẩm Phong Thủy
    collection_id UUID REFERENCES collections(id) ON DELETE SET NULL,
    artist_id UUID REFERENCES artists(id) ON DELETE SET NULL,
    
    -- Thông số đặc thù đồ gỗ thủ công
    material VARCHAR(100) NOT NULL, -- Ví dụ: Gỗ Trầm Hương, Gỗ Sưa Đỏ, Gỗ Mun Hoa, Gỗ Trắc
    wood_age VARCHAR(50),           -- Ví dụ: Phôi tự nhiên > 80 năm
    origin VARCHAR(100),            -- Ví dụ: Rừng già Khánh Hòa, Gia Lai
    height_cm NUMERIC(8, 2),
    width_cm NUMERIC(8, 2),
    depth_cm NUMERIC(8, 2),
    weight_kg NUMERIC(8, 2),
    
    -- Hình ảnh & Video
    images JSONB NOT NULL DEFAULT '[]'::jsonb, -- Mảng đối tượng [{url, alt, isHero}]
    video_url TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_collection ON products(collection_id);
```

### 2.2 Bảng `collections` (Bộ sưu tập tác phẩm)
Quản lý các bộ sưu tập theo chủ đề (Ví dụ: *"Bảo Vật Trầm Hương"*, *"Bộ Sưu Tập Tượng Phật 2026"*).

```sql
CREATE TABLE collections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT,
    cover_image_url TEXT NOT NULL,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_collections_slug ON collections(slug);
```

### 2.3 Bảng `artists` (Nghệ nhân chạm khắc)
Thông tin các nghệ nhân chủ đạo chế tác tác phẩm.

```sql
CREATE TABLE artists (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    title VARCHAR(150), -- Ví dụ: "Nghệ nhân Ưu tú", "Bàn tay vàng Kinh Bắc"
    bio TEXT,
    avatar_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2.4 Bảng `customers` (Tài khoản Khách hàng)
```sql
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2.5 Bảng `carts` & `cart_items` (Giỏ hàng)
```sql
CREATE TABLE carts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    session_id VARCHAR(255), -- Dành cho khách vãng lai
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE cart_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cart_id UUID REFERENCES carts(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    quantity INT NOT NULL DEFAULT 1,
    price_snapshot NUMERIC(15, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2.6 Bảng `orders` & `order_items` (Đơn hàng tinh gọn)
Trạng thái đơn hàng sử dụng enum đơn giản `order_status` gồm 4 nấc rõ ràng.

```sql
CREATE TYPE payment_method AS ENUM ('COD', 'BANK_TRANSFER');
CREATE TYPE order_status AS ENUM ('PENDING', 'PAID', 'COMPLETED', 'CANCELLED');

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(50) UNIQUE NOT NULL, -- Mã đơn dạng WS-YYYYMMDD-XXXX
    customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
    
    -- Thông tin liên hệ nhận hàng
    customer_name VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(20) NOT NULL,
    customer_email VARCHAR(255),
    shipping_address TEXT NOT NULL,
    customer_note TEXT,
    
    -- Tổng tiền & Thanh toán
    total_amount NUMERIC(15, 2) NOT NULL,
    payment_method payment_method NOT NULL DEFAULT 'BANK_TRANSFER',
    status order_status NOT NULL DEFAULT 'PENDING',
    
    -- Thời hạn giữ kho 15 phút cho tác phẩm độc bản
    reservation_expires_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE RESTRICT,
    product_name_snapshot VARCHAR(255) NOT NULL,
    price_at_order NUMERIC(15, 2) NOT NULL,
    quantity INT NOT NULL DEFAULT 1
);

CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_orders_status ON orders(status);
```

### 2.7 Bảng `payments` (Thông tin Chuyển khoản)
Lưu vết chứng từ chuyển khoản và trạng thái thanh toán.

```sql
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    amount NUMERIC(15, 2) NOT NULL,
    method payment_method NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'PENDING', -- PENDING, SUCCESS, FAILED
    proof_image_url TEXT, -- Ảnh chụp bill chuyển khoản
    transaction_code VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2.8 Bảng `custom_inquiries` (Thông tin Khách đặt chế tác riêng qua Zalo)
```sql
CREATE TABLE custom_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contact_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    zalo_number VARCHAR(20),
    wood_preference VARCHAR(100),
    description_of_request TEXT NOT NULL,
    status VARCHAR(50) NOT NULL DEFAULT 'NEW', -- NEW (Mới), CONTACTED (Đã liên hệ qua Zalo), DONE (Đã chốt)
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

### 2.9 Bảng `museum_scenes` (Cảnh Bảo tàng số trên Trang chủ)
```sql
CREATE TABLE museum_scenes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    start_frame INT NOT NULL,
    end_frame INT NOT NULL,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    overlay_title VARCHAR(255),
    overlay_subtitle VARCHAR(255),
    display_order INT DEFAULT 1
);
```

---

## 3. SQL FUNCTION XỬ LÝ KHÓA KHO CHỐNG OVER-SELLING

Đoạn SQL Function chuẩn thực thi transaction khóa dòng (`SELECT FOR UPDATE`) khi tạo đơn hàng:

```sql
CREATE OR REPLACE FUNCTION create_order_with_reservation_lock(
    p_customer_name VARCHAR,
    p_customer_phone VARCHAR,
    p_customer_email VARCHAR,
    p_shipping_address TEXT,
    p_payment_method payment_method,
    p_product_id UUID,
    p_customer_note TEXT DEFAULT NULL
) RETURNS TABLE (out_order_id UUID, out_order_number VARCHAR, out_status TEXT) AS $$
DECLARE
    v_product RECORD;
    v_new_order_id UUID;
    v_new_order_number VARCHAR;
BEGIN
    -- 1. Khóa dòng dữ liệu sản phẩm trong DB (Chặn tranh chấp đồng thời)
    SELECT id, name, price, status, type, stock INTO v_product
    FROM products
    WHERE id = p_product_id
    FOR UPDATE;

    -- 2. Kiểm tra tồn tại và tình trạng sẵn sàng
    IF v_product IS NULL THEN
        RAISE EXCEPTION 'PRODUCT_NOT_FOUND';
    END IF;

    IF v_product.type = 'UNIQUE' AND v_product.status != 'AVAILABLE' THEN
        RAISE EXCEPTION 'PRODUCT_NOT_AVAILABLE';
    END IF;

    -- 3. Khóa trạng thái sản phẩm độc bản sang RESERVED
    IF v_product.type = 'UNIQUE' THEN
        UPDATE products
        SET status = 'RESERVED', updated_at = CURRENT_TIMESTAMP
        WHERE id = p_product_id;
    END IF;

    -- 4. Tạo mã đơn hàng ngẫu nhiên
    v_new_order_number := 'WS-' || to_char(CURRENT_TIMESTAMP, 'YYYYMMDD') || '-' || trunc(random() * 8999 + 1000)::text;
    v_new_order_id := gen_random_uuid();

    -- 5. Tạo đơn hàng (Trạng thái PENDING, khóa giữ kho 15 phút)
    INSERT INTO orders (
        id, order_number, customer_name, customer_phone, customer_email,
        shipping_address, customer_note, total_amount, payment_method,
        status, reservation_expires_at
    ) VALUES (
        v_new_order_id, v_new_order_number, p_customer_name, p_customer_phone, p_customer_email,
        p_shipping_address, p_customer_note, v_product.price, p_payment_method,
        'PENDING', CURRENT_TIMESTAMP + INTERVAL '15 minutes'
    );

    -- 6. Ghi chi tiết đơn hàng
    INSERT INTO order_items (order_id, product_id, product_name_snapshot, price_at_order, quantity)
    VALUES (v_new_order_id, p_product_id, v_product.name, v_product.price, 1);

    RETURN QUERY SELECT v_new_order_id, v_new_order_number, 'SUCCESS'::TEXT;
END;
$$ LANGUAGE plpgsql;
```
