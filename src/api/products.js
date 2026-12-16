import products from "../data/products";

export async function getProducts({ brandId, page = 1, limit = 8 }) {
  const brandProducts = products[brandId];

  if (!brandProducts) {
    throw new Error("Invalid brand");
  }

  const startIndex = (page - 1) * limit;
  const items = brandProducts.slice(startIndex, startIndex + limit);

  return {
    items,
    total: brandProducts.length,
    page,
    totalPages: Math.ceil(brandProducts.length / limit),
  };
}

export async function getProductById({ brandId, productId }) {
  const brandProducts = products[brandId];

  if (!brandProducts) {
    throw new Error("Invalid brand");
  }

  const product = brandProducts.find((item) => item.id === productId);

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
}

export async function toggleFavoriteApi({ brandId, productId, isFavorite }) {
  await new Promise((resolve) => setTimeout(resolve, 250));

  if (Math.random() < 0.08) {
    throw new Error("Failed to update favorite. Rolled back.");
  }

  return { brandId, productId, isFavorite };
}
