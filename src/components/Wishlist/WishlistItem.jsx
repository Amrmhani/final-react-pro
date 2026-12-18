
import React from "react";
import {
    Box,
    Card,
    CardMedia,
    Typography,
    IconButton,
    Chip,
} from "@mui/material";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

export default function WishlistItem({ item, onRemove, isRemoving }) {
    return (
        <Card
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                p: 2,
                borderRadius: 3,
                boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                border: "1px solid",
                borderColor: "divider",
                transition: "0.2s",
                "&:hover": {
                    boxShadow: "0 5px 18px rgba(0,0,0,0.1)",
                },
            }}
        >
            <CardMedia
                component="img"
                image={item.image}
                alt={item.name}
                sx={{
                    width: 120,
                    height: 120,
                    objectFit: "contain",
                    borderRadius: 2,
                    bgcolor: "#f8f8f8",
                }}
            />

            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                    variant="h6"
                    fontWeight={600}
                    sx={{ mb: 1 }}
                >
                    {item.name}
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        flexWrap: "wrap",
                        mb: 1,
                    }}
                >
                    <Typography
                        variant="h6"
                        fontWeight={700}
                        color="primary.main"
                    >
                        ${item.finalPrice}
                    </Typography>

                    {item.discount > 0 && (
                        <>
                            <Typography
                                variant="body2"
                                sx={{
                                    textDecoration: "line-through",
                                    color: "text.secondary",
                                }}
                            >
                                ${item.price}
                            </Typography>

                            <Chip
                                label={`${item.discount}% OFF`}
                                color="error"
                                size="small"
                            />
                        </>
                    )}
                </Box>

                <Typography
                    variant="body2"
                    color="text.secondary"
                >
                    Rating: {item.rate}
                </Typography>

                <Chip
                    label={item.inStock ? "In Stock" : "Out of Stock"}
                    color={item.inStock ? "success" : "default"}
                    size="small"
                    sx={{ mt: 1 }}
                />
            </Box>

            <IconButton
                color="error"
                onClick={() => onRemove(item.productId)}
                disabled={isRemoving}
                aria-label="Remove from wishlist"
            >
                <DeleteOutlineIcon />
            </IconButton>
        </Card>
    );
}
