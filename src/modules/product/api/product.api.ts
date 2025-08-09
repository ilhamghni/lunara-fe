import { getAccessToken } from "@/modules/auth/utils";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Helper untuk header auth
function getAuthHeaders() {
  const token = getAccessToken?.();
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

// Create Product
export async function createProduct(data: {
  name: string;
  price: number;
  cost: number;
  stock?: number;
  is_service: boolean;
  is_processed: boolean;
  type_id: number;
  sub_type_id?: number;
}) {
  const res = await fetch(`${apiUrl}/api/product`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Update Product
export async function updateProduct(
  id: number,
  data: Partial<{
    name: string;
    price: number;
    cost: number;
    stock: number;
    is_service: boolean;
    is_processed: boolean;
    type_id: number;
    sub_type_id?: number;
  }>
) {
  const res = await fetch(`${apiUrl}/api/product/${id}`, {
    method: "PUT",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Activate Product (restore dari deleted)
export async function activateProduct(id: number) {
  const res = await fetch(`${apiUrl}/api/product/activate/${id}`, {
    method: "PATCH",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Delete Product (soft delete)
export async function deleteProduct(id: number) {
  const res = await fetch(`${apiUrl}/api/product/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

// Toggle Product Status
export async function toggleProductStatus(
  id: number,
  isCurrentlyActive: boolean
) {
  if (isCurrentlyActive) {
    return await deleteProduct(id);
  } else {
    return await activateProduct(id);
  }
}

// Get All Products)
export async function getAllProducts() {
  const res = await fetch(`${apiUrl}/api/products`, {
    method: "GET",
    headers: getAuthHeaders(),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
