import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';
import { useQuery } from '@tanstack/react-query';

export default function useWishlist() {

    const getWishlist = async () => {
    const response = await authAxiosInstance.get(`/Wishlist`);

    return response.data.response;
  }
  return useQuery({

    queryKey:['Wishlist'],
    queryFn:getWishlist,
  })
}
