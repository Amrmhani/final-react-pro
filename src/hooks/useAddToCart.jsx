import React from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query';
import authAxiosInstance from '../api/authAxiosInstance';
import { toast } from 'react-toastify';

export default function useAddToCart() {
  const queryClient = useQueryClient();
  const addToCart = async (productId) => {
    const response = await authAxiosInstance.post(`Carts`, { productId: productId, Count: 1 });
    return response.data;
  }

  return useMutation({
    mutationFn: addToCart,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });

      toast.success("Product added to cart successfully");
    },

    onError: () => {
      toast.error("Failed to add product to cart");
    },
  });
}
