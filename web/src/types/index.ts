export type ProductType = 'UNIQUE' | 'STANDARD';
export type ProductStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'PRICE_ON_REQUEST';

export interface Product {
  id: string;
  productCode: string;
  name: string;
  slug: string;
  category: 'TƯỢNG PHONG THỦY' | 'BẢO VẬT TRẦM HƯƠNG' | 'PHÙ ĐIÊU ĐIÊU KHẮC' | 'GỖ QUÝ NGUYÊN KHỐI';
  type: ProductType;
  status: ProductStatus;
  price?: number;
  material: string;
  woodAge?: string;
  origin?: string;
  dimensions?: {
    heightCm: number;
    widthCm: number;
    depthCm: number;
    weightKg: number;
  };
  artistName: string;
  description: string;
  story: string;
  aspectRatio?: '16/9' | '4/5' | '2/3' | '1/1' | '3/4';
}

export interface Artist {
  id: string;
  name: string;
  title: string;
  experienceYears: number;
  specialty: string;
  bio: string;
  sampleArtworkTitle: string;
  sampleMaterial: string;
}

export interface CategoryInfo {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}
