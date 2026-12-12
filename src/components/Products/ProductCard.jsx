
import React, { useState } from "react";
import {
    Box,
    Card,
    CardActionArea,
    CardContent,
    CardMedia,
    Rating,
    Typography,
    IconButton,
    Button,
    Container,
} from "@mui/material";

import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Link } from "react-router-dom";
import useAddToCart from "../../hooks/UseAddToCart";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

export default function ProductCard({ product }) {
    const { mutate: addToCart, isPending } = useAddToCart();
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <Container
            
            sx={{ width: "100%", height: "100%" }}>
            <Card
                sx={{
                    borderRadius: 2,
                    overflow: "hidden",
                    boxShadow: "none",
                    border: "1px solid",
                    borderColor: "divider",
                }}
            >
                <Box sx={{ position: "relative" }}>
                    <CardActionArea
                        component={Link}
                        to={`/Products/${product.id}`}
                    >
                        <CardMedia
                            component="img"
                            image={product.image}
                            alt={product.name || "Product"}
                            sx={{
                                width: "100%",
                                height: 250,
                                objectFit: "cover",
                            }}
                        />
                    </CardActionArea>
                    <IconButton
                        onClick={() => setIsFavorite((prev) => !prev)}
                        sx={{
                            position: "absolute",
                            top: 9,
                            right: 9,
                            width: 36,
                            height: 36,
                            borderRadius: 2,
                            bgcolor: "background.accent",
                            color: isFavorite ? "#E53935" : "#454545",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                            "&:hover": {
                                bgcolor: "background.accent",
                                color: "#E53935",
                            },
                        }}
                    >
                        {isFavorite ? (
                            <FavoriteIcon fontSize="small" />
                        ) : (
                            <FavoriteBorderIcon fontSize="small" />
                        )}
                    </IconButton>
                </Box>
                <CardContent>
                    <Typography fontWeight={600}>
                        {product.name || "Unnamed Product"}
                    </Typography>

                    <Rating
                        value={product.rate ?? 0}
                        precision={0.5}
                        readOnly
                        size="small"
                    />

                    <Box sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1,
                        mt: 1,
                    }}
                    >
                        <Typography variant="h6" color="primary" fontWeight={700}>
                            ${product.price?.toLocaleString("en-US")}
                        </Typography>

                        <Button
                            variant="contained"
                            size="small"
                            startIcon={<AddShoppingCartIcon />}
                            onClick={() => addToCart(product.id)}
                            disabled={isPending}
                            sx={{
                                minWidth: 0,
                                backgroundColor: "background.surface",
                                color: "text.accent"
                            }}
                        >
                            Add
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
}
