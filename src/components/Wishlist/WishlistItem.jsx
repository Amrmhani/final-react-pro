
import React from "react";
import {
    Box,
    Card,
    CardMedia,
    CardContent,
    Typography,
    IconButton,
    Chip,
    Rating,
} from "@mui/material";

import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import CustomButton from "../../components/UI/Button/Button";
import useAddToCart from "../../hooks/useAddToCart";
export default function WishlistItem({ item, onRemove, isRemoving }) {
    const { mutate: addToCart, isPending } = useAddToCart();
    return (
        <Card
            sx={{
                height: "100%",
                borderRadius: 3,
                overflow: "hidden",
                border: "1px solid",
                borderColor: "divider",
                boxShadow: "0 3px 12px rgba(0,0,0,0.05)",
                transition: "0.3s",
                "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 8px 22px rgba(0,0,0,0.10)",
                },
            }}
        >
            <Box sx={{ position: "relative", bgcolor: "#f8f8f8" }}>
                <CardMedia
                    component="img"
                    image={item.image}
                    alt={item.name}
                    sx={{
                        height: 210,
                        width: "100%",
                        objectFit: "contain",
                        p: 2,
                    }}
                />

                <IconButton
                    onClick={() => onRemove(item.productId)}
                    disabled={isRemoving}
                    aria-label="Remove from wishlist"
                    sx={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        bgcolor: "white",
                        color: "error.main",
                        boxShadow: 1,
                        "&:hover": {
                            bgcolor: "#fff0f0",
                        },
                    }}
                >
                    <FavoriteIcon />
                </IconButton>

                {item.discount > 0 && (
                    <Chip
                        label={`${item.discount}% OFF`}
                        color="error"
                        size="small"
                        sx={{
                            position: "absolute",
                            top: 14,
                            left: 12,
                            fontWeight: 700,
                        }}
                    />
                )}
            </Box>

            <CardContent sx={{ p: 2 }}>
                <Typography
                    variant="subtitle1"
                    noWrap
                    sx={{ mb: 1, color: "text.tertiary" , fontWeight:700 }}
                >
                    {item.name}
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1.5,
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{ color: "text.tertiary", fontWeight:700 }}

                    >
                        {item.finalPrice}
                    </Typography>

                    {item.discount > 0 && (
                        <Typography
                            variant="body2"
                            sx={{ textDecoration: "line-through", color: "#908FA0" }}
                        >
                            {item.price}
                        </Typography>
                    )}
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1,
                    }}
                >
                    <Rating
                        value={item.rate}
                        precision={0.5}
                        readOnly
                        size="small"
                    />

                    <Chip
                        label={item.inStock ? "In Stock" : "Out of Stock"}
                        color={item.inStock ? "success" : "default"}
                        size="small"
                        variant="outlined"
                    />
                </Box>
            </CardContent>
            <CustomButton
                fullWidth
                onClick={() => addToCart(item.productId)}
                endIcon={<ShoppingBagOutlinedIcon />}
                disabled={isPending || !item.inStock}
                sx={{
                    borderRadius: 0,
                    py: 1.5,
                    fontWeight: 600,
                    textTransform: "none",
                    boxShadow: "none",
                    color: "text.accent"
                }}
            >
                {!item.inStock
                    ? "Out of Stock"
                    : isPending
                        ? "Adding..."
                        : "Move to Cart"}
            </CustomButton>
        </Card>
    );
}
