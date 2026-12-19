import React from 'react'
import axiosInstance from '../api/axiosInstance';
import { useQuery } from '@tanstack/react-query';

export default function useBrands(categoryId) {
    const getBrands = async () => {
        const response = await axiosInstance.get(`Brands`,{
             params: {
                categoryId: categoryId || undefined,
            },
        });
        return response.data.response;
    }
  return useQuery({
          queryKey: ["Brands", categoryId],
          queryFn: getBrands,
      })
}
