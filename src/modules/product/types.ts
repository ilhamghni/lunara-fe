export interface Product {
  id: number;
  name: string;
  price: number;
  cost: number;
  stock: number,
  is_service: boolean;
  is_processed: boolean;
  is_active: boolean;
  type_id: number;
  sub_type_id?: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface ProductCreateInput {
  name: string;
  price: number;
  cost: number;
  stock: number;
  is_service: boolean;
  is_processed: boolean;
  type_id: number;
  sub_type_id?: number;
}

export type ProductUpdateInput = Partial<ProductCreateInput>

export interface ProductResponse {
  product: { id: number };
}

export interface ProductsResponse {
  products: Product[];
}

// Type
export interface Type {
  id: number;
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface TypeResponse {
  type: { id: number };
}

export interface TypesResponse {
  types: Type[];
}

// Sub Type
export interface SubType {
  id: number;
  name: string;
  type_id: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface SubTypeResponse {
  sub_type: { id: number };
}

export interface SubTypesResponse {
  sub_types: SubType[];
}
