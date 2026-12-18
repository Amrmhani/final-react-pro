import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useUpdateEmail() {

    const queryClient = useQueryClient();
    const UpdateEmail = async (emailData) => {
        const response = await authAxiosInstance.patch(`Profile/change-email`, emailData);
        return response.data;

    }
    return useMutation({
        mutationFn: UpdateEmail,
         onSuccess:()=>{
            queryClient.invalidateQueries({ queryKey: ['Profile'] });
         }
    })
}
