import React from 'react'
import authAxiosInstance  from '../api/authAxiosInstance'
import { useQuery } from '@tanstack/react-query';

export default function useCollection(categoryId) {

    const getCategoriesById = async () => {
        const response = await authAxiosInstance .get(`Products/category/${categoryId}`);
        return response.data.response;
    }
    return useQuery({
        queryKey: ["Collection", categoryId],
        queryFn: getCategoriesById,
        enabled: !!categoryId,
    })
}
