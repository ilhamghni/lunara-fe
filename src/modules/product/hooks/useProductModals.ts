import { useState, useCallback } from "react";
import { Product, ProductCreateInput, Type, SubType } from "../types";

export const useProductModals = () => {
  // Modal states
  const [showProductModal, setShowProductModal] = useState(false);
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [showSubTypeModal, setShowSubTypeModal] = useState(false);

  // Editing states
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingType, setEditingType] = useState<Type | null>(null);
  const [editingSubType, setEditingSubType] = useState<SubType | null>(null);

  // Form states
  const [productForm, setProductForm] = useState<ProductCreateInput>({
    name: "",
    price: 0,
    cost: 0,
    stock: 0,
    is_service: false,
    is_processed: false,
    type_id: 0,
    sub_type_id: undefined,
  });
  const [typeName, setTypeName] = useState("");
  const [subTypeName, setSubTypeName] = useState("");
  const [subTypeTypeId, setSubTypeTypeId] = useState<number>(0);

  // View states
  const [showDeletedProducts, setShowDeletedProducts] = useState(false);
  const [showDeletedTypes, setShowDeletedTypes] = useState(false);
  const [showDeletedSubTypes, setShowDeletedSubTypes] = useState(false);

  // Product modal actions
  const openProductModal = useCallback(() => {
    setShowProductModal(true);
    setEditingProduct(null);
    setProductForm({
      name: "",
      price: 0,
      cost: 0,
       stock: 0,
      is_service: false,
      is_processed: false,
      type_id: 0,
      sub_type_id: undefined,
    });
  }, []);

  const openEditProductModal = useCallback((product: Product) => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      price: product.price,
      cost: product.cost,
      stock: product.stock,
      is_service: product.is_service,
      is_processed: product.is_processed,
      type_id: product.type_id,
      sub_type_id: product.sub_type_id,
    });
    setShowProductModal(true);
  }, []);

  const closeProductModal = useCallback(() => {
    setShowProductModal(false);
    setEditingProduct(null);
  }, []);

  // Type modal actions
  const openTypeModal = useCallback(() => {
    setShowTypeModal(true);
    setEditingType(null);
    setTypeName("");
  }, []);

  const openEditTypeModal = useCallback((type: Type) => {
    setEditingType(type);
    setTypeName(type.name);
    setShowTypeModal(true);
  }, []);

  const closeTypeModal = useCallback(() => {
    setShowTypeModal(false);
    setEditingType(null);
    setTypeName("");
  }, []);

  // SubType modal actions
  const openSubTypeModal = useCallback(() => {
    setShowSubTypeModal(true);
    setEditingSubType(null);
    setSubTypeName("");
    setSubTypeTypeId(0);
  }, []);

  const openEditSubTypeModal = useCallback((subType: SubType) => {
    setEditingSubType(subType);
    setSubTypeName(subType.name);
    setSubTypeTypeId(subType.type_id);
    setShowSubTypeModal(true);
  }, []);

  const closeSubTypeModal = useCallback(() => {
    setShowSubTypeModal(false);
    setEditingSubType(null);
    setSubTypeName("");
    setSubTypeTypeId(0);
  }, []);

  return {
    // Modal states
    showProductModal,
    showTypeModal,
    showSubTypeModal,

    // Editing states
    editingProduct,
    editingType,
    editingSubType,

    // Form states
    productForm,
    setProductForm,
    typeName,
    setTypeName,
    subTypeName,
    setSubTypeName,
    subTypeTypeId,
    setSubTypeTypeId,

    // View states
    showDeletedProducts,
    setShowDeletedProducts,
    showDeletedTypes,
    setShowDeletedTypes,
    showDeletedSubTypes,
    setShowDeletedSubTypes,

    // Actions
    openProductModal,
    openEditProductModal,
    closeProductModal,
    openTypeModal,
    openEditTypeModal,
    closeTypeModal,
    openSubTypeModal,
    openEditSubTypeModal,
    closeSubTypeModal,
  };
};
