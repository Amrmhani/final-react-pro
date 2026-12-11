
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
        width: "100%",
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
              width: "100%",
              height: { xs: 230, sm: 260, md: 290 },
              objectFit: "cover",
            }}
          />
        </CardActionArea>

        {(product.categoryName || product.category?.name) && (
          <Box
            sx={{
              position: "absolute",
              top: 10,
              left: 10,
              px: 1,
              py: 0.5,
              bgcolor: "#F0EFF7",
              color: "#39364D",
              borderRadius: 0.5,
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 0.5,
              pointerEvents: "none",
            }}
          >
            {(product.categoryName || product.category?.name).toUpperCase()}
          </Box>
        )}

        <IconButton
          onClick={() => setIsFavorite((prev) => !prev)}
          sx={{
            position: "absolute",
            top: 9,
            right: 9,
            width: 34,
            height: 34,
            bgcolor: "rgba(255,255,255,0.95)",
            color: isFavorite ? "#E53935" : "#454545",
            "&:hover": {
              bgcolor: "#FFFFFF",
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
              color: "text.secondary",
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
            color: "text.primary",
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
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box sx={{ display: "flex", gap: 0.5 }}>
            {(product.colors || []).map((color, index) => (
              <Box
                key={index}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  bgcolor: color,
                  border: "1px solid",
                  borderColor: "divider",
                }}
              />
            ))}
          </Box>

          <Typography
            sx={{
              fontSize: 19,
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            ${product.price?.toLocaleString("en-US")}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
