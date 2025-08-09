import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Product, ProductCreateInput, Type, SubType } from "../types";
import {
  getAllProducts,
  createProduct,
  updateProduct,
  toggleProductStatus,
} from "../api/product.api";
import {
  getAllTypes,
  createType,
  updateType,
  toggleTypeStatus,
} from "../api/type.api";
import {
  getAllSubTypes,
  createSubType,
  updateSubType,
  toggleSubTypeStatus,
} from "../api/sub-type.api";

export const useProductManager = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [subTypes, setSubTypes] = useState<SubType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Show deleted states
  const [showDeletedProducts, setShowDeletedProducts] = useState(false);
  const [showDeletedTypes, setShowDeletedTypes] = useState(false);
  const [showDeletedSubTypes, setShowDeletedSubTypes] = useState(false);

  // Helper function to handle errors
  const handleError = useCallback((err: unknown): string => {
    if (err instanceof Error) return err.message;
    if (typeof err === "string") return err;
    return "An unknown error occurred";
  }, []);

  // Fetch all data
  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [productsRes, typesRes, subTypesRes] = await Promise.all([
        getAllProducts(),
        getAllTypes(),
        getAllSubTypes(),
      ]);

      setProducts(productsRes.products || []);
      setTypes(typesRes.types || []);
      setSubTypes(subTypesRes.sub_types || []);
    } catch (err: unknown) {
      const errorMessage = handleError(err);
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  const fetchTypesSubTypes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [typesRes, subTypesRes] = await Promise.all([
        getAllTypes(),
        getAllSubTypes(),
      ]);

      setTypes(typesRes.types || []);
      setSubTypes(subTypesRes.sub_types || []);
    } catch (err: unknown) {
      const errorMessage = handleError(err);
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [handleError])

  // Auto-fetch data pada mount
  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  // Toggle show deleted states
  const toggleShowDeletedProducts = useCallback(() => {
    setShowDeletedProducts(!showDeletedProducts);
  }, [showDeletedProducts]);

  const toggleShowDeletedTypes = useCallback(() => {
    setShowDeletedTypes(!showDeletedTypes);
  }, [showDeletedTypes]);

  const toggleShowDeletedSubTypes = useCallback(() => {
    setShowDeletedSubTypes(!showDeletedSubTypes);
  }, [showDeletedSubTypes]);

  // Product operations
  const handleCreateProduct = useCallback(
    async (productData: Partial<Product>) => {
      setLoading(true);
      try {
        const createInput: ProductCreateInput = {
          name: productData.name || "",
          price: productData.price || 0,
          cost: productData.cost || 0,
          stock: productData.stock || 0,
          is_service: productData.is_service || false,
          is_processed: productData.is_processed || false,
          type_id: productData.type_id || 0,
          sub_type_id: productData.sub_type_id,
        };

        await createProduct(createInput);
        toast.success("Product created successfully");
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  const handleUpdateProduct = useCallback(
    async (productData: Partial<Product>) => {
      setLoading(true);
      try {
        if (!productData.id) throw new Error("Product ID is required");

        const updateInput: Partial<ProductCreateInput> = {
          name: productData.name,
          price: productData.price,
          cost: productData.cost,
          stock: productData.stock,
          is_service: productData.is_service,
          is_processed: productData.is_processed,
          type_id: productData.type_id,
          sub_type_id: productData.sub_type_id,
        };

        await updateProduct(productData.id, updateInput);
        toast.success("Product updated successfully");
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  const handleToggleProductStatus = useCallback(
    async (id: number, isCurrentlyActive: boolean) => {
      setLoading(true);
      try {
        await toggleProductStatus(id, isCurrentlyActive);
        toast.success(
          `Product ${
            isCurrentlyActive ? "deactivated" : "activated"
          } successfully`
        );
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  // Type operations
  const handleCreateType = useCallback(
    async (typeData: Partial<Type>) => {
      setLoading(true);
      try {
        await createType({ name: typeData.name || "" });
        toast.success("Type created successfully");
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  const handleUpdateType = useCallback(
    async (typeData: Partial<Type>) => {
      setLoading(true);
      try {
        if (!typeData.id) throw new Error("Type ID is required");

        await updateType(typeData.id, { name: typeData.name || "" });
        toast.success("Type updated successfully");
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  const handleToggleTypeStatus = useCallback(
    async (id: number, isCurrentlyActive: boolean) => {
      setLoading(true);
      try {
        await toggleTypeStatus(id, isCurrentlyActive);
        toast.success(
          `Type ${isCurrentlyActive ? "deactivated" : "activated"} successfully`
        );
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  // SubType operations
  const handleCreateSubType = useCallback(
    async (subTypeData: Partial<SubType>) => {
      setLoading(true);
      try {
        await createSubType({
          name: subTypeData.name || "",
          type_id: subTypeData.type_id || 0,
        });
        toast.success("Sub type created successfully");
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  const handleUpdateSubType = useCallback(
    async (subTypeData: Partial<SubType>) => {
      setLoading(true);
      try {
        if (!subTypeData.id) throw new Error("SubType ID is required");

        await updateSubType(subTypeData.id, {
          name: subTypeData.name || "",
          type_id: subTypeData.type_id || 0,
        });
        toast.success("Sub type updated successfully");
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  const handleToggleSubTypeStatus = useCallback(
    async (id: number, isCurrentlyActive: boolean) => {
      setLoading(true);
      try {
        await toggleSubTypeStatus(id, isCurrentlyActive);
        toast.success(
          `Sub type ${
            isCurrentlyActive ? "deactivated" : "activated"
          } successfully`
        );
        await fetchAll();
      } catch (err: unknown) {
        const errorMessage = handleError(err);
        toast.error(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [fetchAll, handleError]
  );

  return {
    // State
    products,
    types,
    subTypes,
    loading,
    error,
    showDeletedProducts,
    showDeletedTypes,
    showDeletedSubTypes,

    // Actions
    fetchAll,
    fetchTypesSubTypes,
    toggleShowDeletedProducts,
    toggleShowDeletedTypes,
    toggleShowDeletedSubTypes,
    handleCreateProduct,
    handleUpdateProduct,
    handleToggleProductStatus,
    handleCreateType,
    handleUpdateType,
    handleToggleTypeStatus,
    handleCreateSubType,
    handleUpdateSubType,
    handleToggleSubTypeStatus,
  };
};
