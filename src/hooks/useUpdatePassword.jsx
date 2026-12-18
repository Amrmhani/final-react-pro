import { useMutation, useQueryClient } from '@tanstack/react-query';
import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance';

export default function useUpdatePassword() {

    const queryClient = useQueryClient();
    const UpdatePassword = async (PasswordData) => {
        const response = await authAxiosInstance.patch(`Profile/change-password`, PasswordData);
        return response.data;

    }
    return useMutation({
        mutationFn: UpdatePassword,
    })
}
