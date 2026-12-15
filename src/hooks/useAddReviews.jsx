import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance'
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useAddReviews() {
  const queryClient = useQueryClient();

  const addReviews = async (productId, reviewData) => {
    const response = await authAxiosInstance(`Products/${productId}/reviews`, reviewData);

    return response.data.response;
  }


  return useMutation({
    mutationFn: addReviews,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["Reviews"],
      });
    },
  });
}
