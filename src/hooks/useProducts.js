import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProducts,
  getProductById,
  toggleFavoriteApi,
} from "../api/products";

export function useProducts(brandId, page = 1) {
  return useQuery({
    queryKey: ["products", brandId, page],
    queryFn: () => getProducts({ brandId, page }),
    enabled: Boolean(brandId),
    staleTime: 60 * 1000,
  });
}

export function useProduct(brandId, productId) {
  return useQuery({
    queryKey: ["product", brandId, productId],
    queryFn: () => getProductById({ brandId, productId }),
    enabled: Boolean(brandId && productId),
    staleTime: 60 * 1000,
  });
}

export function useToggleFavorite(brandId, page = 1) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, isFavorite }) =>
      toggleFavoriteApi({ brandId, productId, isFavorite }),

    onMutate: async ({ productId, isFavorite }) => {
      await queryClient.cancelQueries({
        queryKey: ["products", brandId, page],
      });

      const previousProducts = queryClient.getQueryData([
        "products",
        brandId,
        page,
      ]);

      queryClient.setQueryData(
        ["products", brandId, page],
        (oldData) => {
          if (!oldData) return oldData;
          return {
            ...oldData,
            items: oldData.items.map((item) =>
              item.id === productId ? { ...item, isFavorite } : item,
            ),
          };
        },
      );

      return { previousProducts };
    },

    onError: (_err, _variables, context) => {
      if (context && context.previousProducts) {
        queryClient.setQueryData(
          ["products", brandId, page],
          context.previousProducts,
        );
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["products", brandId, page],
      });
    },
  });
}
