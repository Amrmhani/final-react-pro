import React from "react";
import {
  Alert,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  CircularProgress,
  Typography,
} from "@mui/material";
import ProductCard from "./ProductCard";


export default function Products({ products = [] }) {
 
  return (
    <Box>
      <Typography
        variant="h5"
        component="h2"
        sx={{ mb: 2 }}
      >
        Products
      </Typography>

      <Box sx={{
        display: "grid", gap: 2,
        gridTemplateColumns: {
          xs: "repeat(2,1fr)",
          sm: "repeat(3,1fr)",
          md: "repeat(4,1fr)",


        }
      }}>
        {products.slice(0, 4).map((product) => (
          <ProductCard
            product={product}
            key={product.id}
          />
        ))}
      </Box>
    </Box>
  )
}