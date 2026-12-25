import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';
import { useQuery } from '@tanstack/react-query';
import { useAuthstore } from '../store/useAuthStore';

export default function useWishlist() {
  const token = useAuthstore((state) => state.token);

  const getWishlist = async () => {
    const response = await authAxiosInstance.get(`/Wishlist`);

    return response.data.response;
  }
  return useQuery({
    queryKey: ['Wishlist'],
    queryFn: getWishlist,
    enabled: !!token,
  })
}
