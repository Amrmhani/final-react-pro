import React from 'react'
import { useProducts } from '../hooks/UseProducts';
import { Alert, CircularProgress } from '@mui/material';

export default function Shop() {
    const { data, isLoading, isError } = useProducts();
    
        if (isLoading) {
           return <CircularProgress />
        }
        if(isError){
            return <Alert severity="error">Faild to load products</Alert>
          }
    return (
        <div>

        </div>
    )
}
