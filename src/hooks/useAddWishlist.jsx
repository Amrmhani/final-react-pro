import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useAddWishlist() {

    const queryClient = useQueryClient();
    const addWishlist = async (productId) => {
        const response = await authAxiosInstance.post(`/Wishlist/${productId}`);

        return response.data.response;
    }
    return useMutation({
        mutationFn: addWishlist,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Wishlist'] });
        }
    })
}
