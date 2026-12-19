import React from 'react'
import axiosInstance from '../api/axiosInstance';
import { useQuery } from '@tanstack/react-query';

export default function useBrands() {
    const getBrands = async () => {
        const response = await axiosInstance.get(`Brands`);
        return response.data.response;
    }
  return useQuery({
          queryKey: ["Brands"],
          queryFn: getBrands,
      })
}
