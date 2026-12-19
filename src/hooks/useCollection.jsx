import React from 'react'
import axiosInstance from '../api/axiosInstance'
import { useQuery } from '@tanstack/react-query';

export default function useCollection(categoryId) {

    const getCategoriesById = async () => {
        const response = await axiosInstance.get(`Products/category/${categoryId}`);
        return response.data.response;
    }
    return useQuery({
        queryKey: ["Collection", categoryId],
        queryFn: getCategoriesById,
        enabled: !!categoryId,
    })
}
