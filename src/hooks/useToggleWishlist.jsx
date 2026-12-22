import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useToggleWishlist() {

    const queryClient = useQueryClient();
    const toggleWishlist = async (productId) => {
        const response = await authAxiosInstance.post(`/Wishlist/toggle/${productId}`);

        return response.data.response;
    }
    return useMutation({
        mutationFn: toggleWishlist,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['Wishlist'] });

            queryClient.invalidateQueries({ queryKey: ['Products'] });

            queryClient.invalidateQueries({ queryKey: ['home'] });
            
            queryClient.invalidateQueries({ queryKey: ["Collection"] });

            queryClient.invalidateQueries({queryKey: ["BrandProducts"]});
        }
    })
}
