import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useClearWishlist() {

    const queryClient = useQueryClient();
    const clearWishlist = async () => {
        const response = await authAxiosInstance.delete(`/Wishlist/clear`);

        return response.data.response;
    }
    return useMutation({
        mutationFn: clearWishlist,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Wishlist'] });
        }
    })
}
