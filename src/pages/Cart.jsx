import React from 'react'
import useCart from '../hooks/useCart'
import { useAuthstore } from '../store/useAuthStore'
import { Alert, Box, Button, CircularProgress, Container, IconButton, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import CartItem from '../components/Cart/CartItem';
import CartSummary from '../components/Cart/CartSummary';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import useCleareItems from '../hooks/useCleareItems';
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useTranslation } from 'react-i18next';
export default function Cart() {
  const token = useAuthstore((state) => state.token);
  const { data, isPending, isError } = useCart();
  const { mutate: cleareCartItem, isPending: isClearPending } = useCleareItems();

  const { t } = useTranslation();
  const handeleCleare = () => {
    cleareCartItem();
  };
  if (!token) {
    return (
      <Box>
        <Typography>
          {t("cart.loginMessage")}
        </Typography>
        <Button component={Link} to="/login">{t("cart.login")}</Button>
      </Box>
    )
  }

  if (isPending) {
    return <CircularProgress />
  }

  if (isError) {
    return <Alert severity="error">{t("cart.loadingError")}</Alert>
  }

  if (!data?.items?.length) {
    return (
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Alert severity="info" sx={{ mb: 3 }}>
          {t("cart.emptyCart")}
        </Alert>

        <Button
          component={Link}
          to="/shop"
          variant="contained"
        >
          {t("cart.continueShopping")}
        </Button>
      </Container>
    );
  }
  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>

      <Box sx={{ mb: 4 }}>
        <Typography
          fontSize={13}
          fontWeight={700}
          letterSpacing={1.5}
          sx={{ color: "text.links" }}
        >
          {t("cart.eyebrow")}
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: 32, md: 46 },
            fontWeight: 700,
            color: "text.tertiary",
          }}
        >
          {t("cart.title")}
          <Typography
            component="span"
            fontSize={16}
            fontWeight={500}
            sx={{ ml: 1, color: "text.secondary" }}
          >
            {t("cart.itemsCount", {
              count: data?.items?.length || 0
            })}
          </Typography>
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "2fr 1fr",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        <Box>

          <Box
            sx={{
              display: {
                xs: "none", "@media (min-width:1001px)": {
                  display: "grid",
                },
              },
              gridTemplateColumns:
                "minmax(0, 2.4fr) minmax(100px, 0.7fr) minmax(130px, 0.8fr) minmax(130px, 0.8fr)",
              alignItems: "center",
              bgcolor: "action.hover",
              p: 2,
              borderRadius: 1,
            }}
          >
            <Typography fontSize={12} fontWeight={700}>
              {t("cart.productDetails")}
            </Typography>
            <Typography fontSize={12} fontWeight={700} sx={{ transform: "translateX(clamp(0px, 2vw, 40px))" }}>
              {t("cart.unitPrice")}
            </Typography>

            <Typography fontSize={12} fontWeight={700} sx={{ transform: "translateX(clamp(0px, 2vw, 40px))" }}>
              {t("cart.quantity")}
            </Typography>

            <Typography fontSize={12} fontWeight={700} sx={{ transform: "translateX(clamp(0px, 2vw, 40px))" }}>
              {t("cart.total")}
            </Typography>

          </Box>

          {data?.items?.map((item) => (
            <CartItem
              key={item.productId}
              item={item}
            />
          ))}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mt: 2,
              gridColumn: "1 / -1",
            }}
          >
            <Box
              component={Link}
              to="/shop"
              sx={{
                textDecoration: "none",
                color: "text.tertiary",
                fontWeight: 600,
                "&:hover": {
                  color: "secondary.main",
                },
              }}
            >
              <ArrowBackIcon fontSize="small" />
              {t("cart.continueShopping")}
            </Box>

            <Button
              onClick={handeleCleare}
              disabled={isClearPending || !data?.items?.length}
              color="error"
              startIcon={<DeleteSweepIcon />}
            >
              {isClearPending
                ? t("cart.clearing")
                : t("cart.clearCart")}
            </Button>
          </Box>
        </Box>

        <Box>
          <CartSummary total={data.cartTotal} />
        </Box>
      </Box>
    </Container>
  )
}
