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
export default function Cart() {
  const token = useAuthstore((state) => state.token);
  const { data, isPending, isError } = useCart();
  const { mutate: cleareCartItem, isPending: isClearPending } = useCleareItems();

  const handeleCleare = () => {
    cleareCartItem();
  };
  if (!token) {
    return (
      <Box>
        <Typography>
          Please login to view your cart
        </Typography>
        <Button component={Link} to="/login">login</Button>
      </Box>
    )
  }

  if (isPending) {
    return <CircularProgress />
  }

  if (isError) {
    return <Alert severity="error">Faild to load cart items</Alert>
  }

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>

      <Box sx={{ mb: 4 }}>
        <Typography
          fontSize={13}
          fontWeight={700}
          letterSpacing={1.5}
          color="primary.main"
        >
          REVIEW & CHECKOUT
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: 32, md: 46 },
            fontWeight: 700,
            color: "text.primary",
          }}
        >
          Your Shopping Bag
          <Typography
            component="span"
            color="text.secondary"
            fontSize={16}
            fontWeight={500}
            sx={{ ml: 1 }}
          >
            ({data?.items?.length || 0} items)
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
              display: { xs: "none", md: "grid" },
              gridTemplateColumns: "2fr 0.7fr 0.8fr 0.6fr",
              alignItems: "center",
              bgcolor: "action.hover",
              p: 2,
              borderRadius: 1,
            }}
          >
            <Typography fontSize={12} fontWeight={700}>
              PRODUCT DETAILS
            </Typography>

            <Typography fontSize={12} fontWeight={700} textAlign="center">
              UNIT PRICE
            </Typography>

            <Typography fontSize={12} fontWeight={700} textAlign="center">
              QUANTITY
            </Typography>

            <Typography fontSize={12} fontWeight={700} textAlign="center">
              TOTAL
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
                color: "primary.main",
                fontWeight: 600,
                "&:hover": {
                  color: "secondary.main",
                },
              }}
            >
              <ArrowBackIcon fontSize="small" />
              Continue Shopping
            </Box>

            <Button
              onClick={handeleCleare}
              disabled={isClearPending || !data?.items?.length}
              color="error"
              startIcon={<DeleteSweepIcon />}
            >
              {isClearPending ? "Clearing..." : "Clear Cart"}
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
