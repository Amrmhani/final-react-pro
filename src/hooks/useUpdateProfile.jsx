import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useUpdateProfile() {

    const queryClient = useQueryClient();
    const UpdateProfile = async (profileData) => {
        const response = await authAxiosInstance.patch(`Profile`, profileData);
        return response.data;

    }
    return useMutation({
        mutationFn: UpdateProfile,
         onSuccess:()=>{
            queryClient.invalidateQueries({ queryKey: ['Profile'] });
         }
    })
}
