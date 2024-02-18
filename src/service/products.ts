import { Product, ProductRaw } from 'src/types';

export const productMapper = (products: ProductRaw[]): Product[] | [] => {
  if (products?.length && products.length > 0) {
    const mappedProducts = products.map((product) => ({
      ...product,
      category: product.category.name,
      categoryId: product.category_id,
      createdAt: product.created_at,
      updatedAt: product.updated_at,
      isFeatured: product.is_featured,
    }));
    return mappedProducts;
  }
  return [];
};
