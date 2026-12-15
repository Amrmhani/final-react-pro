import React from 'react'
import authAxiosInstance from '../api/authAxiosInstance'

export default function useAddReviews() {

  const addReviews = async (productId,reviewData) => {
    const response = await authAxiosInstance(`Products/${productId}/reviews`,reviewData);

    return response.data.response;
  }


  return (
    <div>

    </div>
  )
}
