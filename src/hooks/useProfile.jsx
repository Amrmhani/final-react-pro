import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance'
import { useQuery } from '@tanstack/react-query';

export default function useProfile() {
    const getProducts = async () => {
    const response = await authAxiosInstance.get(`Profile`);

    return response.data.response.data;
}
  return useQuery({
    queryKey: ["Profile"],
    queryFn:getProducts,
    staleTime: 1000 * 60 * 5
   });
}
