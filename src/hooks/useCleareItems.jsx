import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';

export default function useCleareItems() {

  const queryClient = useQueryClient();

  const clearCart = async () => {
    const response = await authAxiosInstance.delete("Carts/clear");
    return response.data;
  };
  return useMutation({
    mutationFn: clearCart,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cart"],
      });

      toast.success("Cart cleared successfully");
    },

    onError: () => {
      toast.error("Failed to clear cart");
    },
  });
}
