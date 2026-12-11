import React from 'react'
import { useProducts } from '../hooks/UseProducts';
import { Alert, Box, CircularProgress, Container, Grid, Typography } from '@mui/material';
import ProductCard from '../components/Products/ProductCard';

export default function Shop() {
    
    const { data: products, isLoading, isError } = useProducts();

    if (isLoading) {
        return <CircularProgress />
    }
    if (isError) {
        return <Alert severity="error">Faild to load products</Alert>
    }
    return (
        <Box>
            <Container maxWidth="xl" sx={{ py: 5 }}>

                <Typography variant="h4" fontWeight={700} mb={4}>
                    Shop All Products
                </Typography>

                <Grid container spacing={3}>
                    {products?.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </Grid>

            </Container>
        </Box>
    )
}
