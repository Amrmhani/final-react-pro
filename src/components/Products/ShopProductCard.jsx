
import { useState } from "react";
import {
    Box,
    Card,
    CardActionArea,
    CardMedia,
    CardContent,
    Typography,
    IconButton,
    Rating,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { Link } from "react-router-dom";

export default function ShopProductCard({ product }) {
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <Card
            sx={{
                width: "284px",
                borderRadius: 2,
                overflow: "hidden",
                boxShadow: "none",
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.accent",
                transition: "0.3s ease",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                },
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
                            width: "284px",
                            height: { xs: 230, sm: 260, md: 350 },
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

            <CardContent
                sx={{
                    p: 1.5,
                    "&:last-child": { pb: 1.5 },
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1,
                        mb: 0.5,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 10,
                            color: "text.tertiary",
                            textTransform: "uppercase",
                            letterSpacing: 0.4,
                        }}
                    >
                        {product.categoryName || product.category?.name || ""}
                    </Typography>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Rating
                            value={product.rate ?? 0}
                            precision={0.5}
                            readOnly
                            size="small"
                        />

                        <Typography sx={{ fontSize: 11, fontWeight: 600 }}>
                            {(product.rate ?? 0).toFixed(1)}
                        </Typography>

                        {product.reviewsCount != null && (
                            <Typography sx={{ fontSize: 10, color: "text.secondary" }}>
                                ({product.reviewsCount})
                            </Typography>
                        )}
                    </Box>
                </Box>

                <Typography
                    component="h3"
                    sx={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: "text.tertiary",
                        mb: 1.5,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                    }}
                >
                    {product.name || "Unnamed Product"}
                </Typography>

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        alignItems: "center",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 19,
                            fontWeight: 700,
                            color: "text.tertiary",
                        }}
                    >
                        ${product.price?.toLocaleString("en-US")}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
}
