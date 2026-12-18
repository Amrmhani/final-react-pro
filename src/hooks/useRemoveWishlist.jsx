import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useRemoveWishlist() {

    const queryClient = useQueryClient();
    const deleteWishlist = async (productId) => {
        const response = await authAxiosInstance.delete(`/Wishlist/${productId}`);

        return response.data.response;
    }
    return useMutation({
        mutationFn: deleteWishlist,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Wishlist'] });
        }
    })
}
