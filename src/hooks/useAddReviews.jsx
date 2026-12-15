import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance'
import { useMutation, useQueryClient } from '@tanstack/react-query';

export default function useAddReviews(productId) {
  const queryClient = useQueryClient();

  const addReviews = async (reviewData) => {
    const response = await authAxiosInstance.post(`Products/${productId}/reviews`, reviewData);

    return response.data.response;
  }


 return useMutation({
    mutationFn: addReviews,
    onError: (error) => {
        console.log("Status:", error.response?.status);
        console.log("Backend Error:", error.response?.data);
        console.log("Message:", error.message);
    },
});
}
