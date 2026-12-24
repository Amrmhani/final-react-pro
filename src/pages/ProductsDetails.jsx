
import React from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Rating,
  Stack,
  Typography,
} from "@mui/material";

import { useNavigate, useParams } from "react-router-dom";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

import useProduct from "../hooks/useProduct";
import { useAuthstore } from "../store/useAuthStore";
import AddReview from "../components/Products/AddReview";
import useAddToCart from "../hooks/useAddToCart";
import { useTranslation } from "react-i18next";

export default function ProductDetails() {
  const token = useAuthstore((state) => state.token);
  const navigate = useNavigate();
  const { id } = useParams();

  const { t } = useTranslation();
  const {
    mutate: addToCart,
    isPending: addToCartPending,
  } = useAddToCart();

  const {
    data,
    isPending,
    isError,
  } = useProduct(id);

  if (isPending) {
    return (
      <Box
        sx={{
          minHeight: "60vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !data) {
    return (
      <Container sx={{ py: 8 }}>
        <Alert severity="error">
          {t("productDetails.loadingError")}
        </Alert>
      </Container>
    );
  }

  const inStock = data.quantity > 0;

  const handleAddToCart = () => {
    if (!token) {
      navigate("/login");
      return;
    }

    addToCart(data.id);
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>

      <Paper
        elevation={0}
        sx={{
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 4,
          overflow: "hidden",
          bgcolor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },
            gap: { xs: 2, md: 5 },
            p: { xs: 2, sm: 3, md: 5 },
          }}
        >

          <Box
            sx={{
              bgcolor: "background.accent",
              borderRadius: 3,
              minHeight: { xs: 280, sm: 380, md: 480 },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 3,
            }}
          >
            <Box
              component="img"
              src={data.image}
              alt={data.name}
              sx={{
                width: "100%",
                height: { xs: 260, sm: 350, md: 420 },
                objectFit: "contain",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.04)",
                },
              }}
            />
          </Box>

          <Stack
            spacing={2.5}
            justifyContent="center"
            sx={{ py: { xs: 1, md: 2 } }}
          >

            <Box>
              <Chip
                label={t("productDetails.eyebrow")}
                size="small"
                sx={{
                  bgcolor: "action.selected",
                  color: "primary.main",
                  fontWeight: 700,
                  fontSize: 10,
                  letterSpacing: 1,
                  mb: 2,
                }}
              />

              <Typography
                component="h1"
                sx={{
                  fontSize: {
                    xs: 25,
                    sm: 30,
                    md: 36,
                  },
                  fontWeight: 800,
                  color: "text.primary",
                  lineHeight: 1.3,
                }}
              >
                {data.name}
              </Typography>
            </Box>

            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
            >
              <Rating
                value={data.rate ?? 0}
                precision={0.5}
                readOnly
              />

              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight={600}
              >
                {(data.rate ?? 0).toFixed(1)} / 5
              </Typography>
            </Stack>

            <Divider />

            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
                mb={0.5}
              >
                {t("productDetails.price")}
              </Typography>

              <Typography
                sx={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: "primary.main",
                }}
              >
                ${data.price?.toLocaleString("en-US")}
              </Typography>
            </Box>

            <Box>
              <Chip
                icon={<Inventory2OutlinedIcon />}
                label={
                  inStock
                    ? t("productDetails.inStock", { count: data.quantity })
                    : t("productDetails.outOfStock")
                }
                color={inStock ? "success" : "error"}
                variant="outlined"
                sx={{
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            </Box>

            <Box>
              <Typography
                fontWeight={700}
                mb={1}
                color="text.primary"
              >
                {t("productDetails.description")}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  lineHeight: 1.9,
                  whiteSpace: "pre-line",
                }}
              >
                {data.description || t("productDetails.noDescription")}
              </Typography>
            </Box>

            <Divider />

            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<ShoppingCartOutlinedIcon />}
              disabled={!inStock || addToCartPending}
              onClick={handleAddToCart}
              sx={{
                py: 1.6,
                borderRadius: 2,
                fontWeight: 700,
                fontSize: 15,
                textTransform: "none",
                boxShadow: "none",
                "&:hover": {
                  boxShadow: "0 5px 15px rgba(78,69,213,0.2)",
                },
              }}
            >
              {addToCartPending
                ? t("productDetails.addingToCart")
                : inStock
                  ? t("productDetails.addToCart")
                  : t("productDetails.outOfStock")}
            </Button>

            <Stack
              direction="row"
              spacing={2}
              justifyContent="space-between"
              sx={{
                pt: 1,
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <Stack
                direction="row"
                spacing={0.7}
                alignItems="center"
              >
                <VerifiedOutlinedIcon
                  sx={{ color: "success.main", fontSize: 19 }}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  {t("productDetails.quality")}
                </Typography>
              </Stack>

              <Stack
                direction="row"
                spacing={0.7}
                alignItems="center"
              >
                <LocalShippingOutlinedIcon
                  sx={{ color: "primary.main", fontSize: 19 }}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                >
                  {t("productDetails.delivery")}
                </Typography>
              </Stack>
            </Stack>

          </Stack>
        </Box>
      </Paper>

      <Box sx={{ mt: { xs: 5, md: 7 } }}>
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: 23, md: 28 },
            fontWeight: 800,
            mb: 1,
          }}
        >
          {t("productDetails.customerReviews")}
        </Typography>

        <Typography
          color="text.secondary"
          variant="body2"
          sx={{ mb: 3 }}
        >
          {t("productDetails.reviewDescription")}
        </Typography>

        <AddReview productId={data.id} />
      </Box>

    </Container>
  );
}
