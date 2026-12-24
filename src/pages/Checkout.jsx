
import React, { useState } from "react";
import {
    Alert,
    Box,
    Button,
    Checkbox,
    CircularProgress,
    Container,
    Divider,
    FormControl,
    FormControlLabel,
    Paper,
    Radio,
    RadioGroup,
    Typography,
} from "@mui/material";

import { Link } from "react-router-dom";

import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import CreditCardOutlinedIcon from "@mui/icons-material/CreditCardOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

import useCart from "../hooks/useCart";
import useCheckout from "../hooks/useCheckout";
import { useAuthstore } from "../store/useAuthStore";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export default function Checkout() {
    const token = useAuthstore((state) => state.token);

    const { data, isPending, isError } = useCart();

    const { mutate: checkout, isPending: isPlacingOrder } = useCheckout();

    const [paymentMethod, setPaymentMethod] = useState("Visa");
    const [sameAsShipping, setSameAsShipping] = useState(true);

    const { t } = useTranslation();

    const items = data?.items || [];
    const total = Number(data?.cartTotal || 0);

    const handlePlaceOrder = () => {
        checkout(paymentMethod, {
            onSuccess: (data) => {
                if (paymentMethod === "Visa") {
                    window.location.href = data.url;
                    return;
                }

                toast.success(t("checkout.orderPlaced"));
            },
            onError: (error) => {
                toast.error(
                    error?.response?.data?.message ||
                    t("checkout.orderFailed")
                );
            }
        });
    };

    if (!token) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Alert severity="warning">
                    {t("checkout.loginRequired")}
                </Alert>

                <Button
                    component={Link}
                    to="/login"
                    variant="contained"
                    sx={{ mt: 2 }}
                >
                    {t("checkout.login")}
                </Button>
            </Container>
        );
    }

    if (isPending) {
        return (
            <Box
                sx={{
                    minHeight: "60vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Container sx={{ py: 5 }}>
                <Alert severity="error">
                    {t("checkout.loadingError")}
                </Alert>
            </Container>
        );
    }

    if (!items.length) {
        return (
            <Container sx={{ py: 6 }}>
                <Alert severity="info">
                    {t("checkout.emptyCart")}
                </Alert>

                <Button
                    component={Link}
                    to="/shop"
                    variant="contained"
                    sx={{ mt: 2 }}
                >
                    {t("checkout.continueShopping")}
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>


            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        md: "1.35fr 0.95fr"
                    },
                    gap: 3,
                    alignItems: "start"
                }}
            >
                <Box>
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2,
                            mb: 4,
                            display: "flex",
                            alignItems: "center",
                            gap: 2,
                            bgcolor: "action.hover",
                            borderRadius: 2
                        }}
                    >
                        <LocalShippingOutlinedIcon
                            color="primary"
                            fontSize="large"
                        />

                        <Box>
                            <Typography
                                fontSize={11}
                                fontWeight={700}
                                color="text.secondary"
                            >
                                {t("checkout.deliveringTo")}
                            </Typography>

                            <Typography fontWeight={600}>
                                {t("checkout.savedAddress")}
                            </Typography>
                        </Box>
                    </Paper>

                    <Box sx={{ mb: 4 }}>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 1
                            }}
                        >
                            <Typography
                                variant="h5"
                                fontWeight={700}
                                color="text.primary"
                            >
                                {t("checkout.paymentMethod")}
                            </Typography>

                            <Typography
                                fontSize={11}
                                color="primary.main"
                                fontWeight={700}
                            >
                                <LockOutlinedIcon
                                    sx={{
                                        fontSize: 13,
                                        verticalAlign: "middle",
                                        mr: 0.5
                                    }}
                                />
                                {t("checkout.securePayment")}
                            </Typography>
                        </Box>

                        <Typography
                            fontSize={13}
                            color="text.secondary"
                            sx={{ mb: 2 }}
                        >
                            {t("checkout.paymentDescription")}
                        </Typography>

                        <FormControl fullWidth>
                            <RadioGroup
                                value={paymentMethod}
                                onChange={(e) =>
                                    setPaymentMethod(e.target.value)
                                }
                                sx={{ gap: 2 }}
                            >
                                <Paper
                                    elevation={0}
                                    sx={{
                                        border: 2,
                                        borderColor:
                                            paymentMethod === "Visa"
                                                ? "primary.main"
                                                : "divider",
                                        borderRadius: 2,
                                        overflow: "hidden"
                                    }}
                                >
                                    <FormControlLabel
                                        value="Visa"
                                        control={<Radio />}
                                        sx={{
                                            m: 0,
                                            p: 1.5,
                                            width: "100%",
                                            minHeight: 64,
                                            "& .MuiFormControlLabel-label": {
                                                flex: 1
                                            }
                                        }}
                                        label={
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    width: "100%",
                                                    gap: 1
                                                }}
                                            >
                                                <Box>
                                                    <Typography
                                                        fontWeight={700}
                                                        fontSize={14}
                                                    >
                                                        {t("checkout.visa")}
                                                    </Typography>

                                                    <Typography
                                                        fontSize={12}
                                                        color="text.secondary"
                                                    >
                                                        {t("checkout.visaDescription")}
                                                    </Typography>
                                                </Box>

                                                <CreditCardOutlinedIcon
                                                    sx={{
                                                        color: "primary.main",
                                                        fontSize: 30,
                                                        mr: 1
                                                    }}
                                                />
                                            </Box>
                                        }
                                    />
                                </Paper>

                                <Paper
                                    elevation={0}
                                    sx={{
                                        border: 2,
                                        borderColor:
                                            paymentMethod === "Cash"
                                                ? "primary.main"
                                                : "transparent",
                                        bgcolor: "action.hover",
                                        borderRadius: 2,
                                        overflow: "hidden"
                                    }}
                                >
                                    <FormControlLabel
                                        value="Cash"
                                        control={<Radio />}
                                        sx={{
                                            m: 0,
                                            p: 1.5,
                                            width: "100%",
                                            minHeight: 64,
                                            "& .MuiFormControlLabel-label": {
                                                flex: 1
                                            }
                                        }}
                                        label={
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                    alignItems: "center",
                                                    width: "100%",
                                                    gap: 1
                                                }}
                                            >
                                                <Box>
                                                    <Typography
                                                        fontWeight={700}
                                                        fontSize={14}
                                                    >
                                                        {t("checkout.cash")}
                                                    </Typography>

                                                    <Typography
                                                        fontSize={12}
                                                        color="text.secondary"
                                                    >
                                                        {t("checkout.cashDescription")}
                                                    </Typography>
                                                </Box>

                                                <PaymentsOutlinedIcon
                                                    sx={{
                                                        fontSize: 28,
                                                        mr: 1,
                                                        color: "text.secondary"
                                                    }}
                                                />
                                            </Box>
                                        }
                                    />
                                </Paper>
                            </RadioGroup>
                        </FormControl>
                    </Box>

                    <Paper
                        elevation={0}
                        sx={{
                            p: 2.5,
                            borderRadius: 2,
                            mb: 3
                        }}
                    >
                        <Typography
                            variant="h6"
                            fontWeight={700}
                            sx={{ mb: 1 }}
                        >
                            {t("checkout.billingAddress")}
                        </Typography>

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={sameAsShipping}
                                    onChange={(e) =>
                                        setSameAsShipping(e.target.checked)
                                    }
                                />
                            }
                            label={
                                <Typography
                                    fontWeight={600}
                                    fontSize={14}
                                >
                                    {t("checkout.sameAsShipping")}
                                </Typography>
                            }
                        />

                        <Typography
                            fontSize={12}
                            color="text.secondary"
                            sx={{ ml: 4 }}
                        >
                            {sameAsShipping
                                ? t("checkout.shippingAddressUsed")
                                : t("checkout.differentBillingAddress")}
                        </Typography>
                    </Paper>

                    <Button
                        fullWidth
                        variant="contained"
                        size="large"
                        disabled={isPlacingOrder}
                        onClick={handlePlaceOrder}
                        startIcon={
                            isPlacingOrder
                                ? <CircularProgress size={18} color="inherit" />
                                : <LockOutlinedIcon />
                        }
                        sx={{
                            py: 1.5,
                            borderRadius: 2,
                            fontSize: 16,
                            fontWeight: 700,
                            textTransform: "none",
                            boxShadow: 2
                        }}
                    >
                        {isPlacingOrder
                            ? t("checkout.processing")
                            : `${t("checkout.placeOrder")} • $${total.toFixed(2)}`}
                    </Button>

                    <Typography
                        textAlign="center"
                        fontSize={11}
                        color="text.secondary"
                        sx={{ mt: 1.5 }}
                    >
                        {t("checkout.termsAgreement")}{" "}
                        {t("checkout.termsOfService")}{" "}
                        {t("checkout.privacyPolicy")}.
                    </Typography>
                </Box>

                <Box>
                    <Paper
                        elevation={1}
                        sx={{
                            p: 2.5,
                            borderRadius: 2
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                mb: 2
                            }}
                        >
                            <Typography
                                variant="h6"
                                fontWeight={700}
                            >
                                {t("checkout.orderSummary")}
                            </Typography>

                            <Typography
                                component={Link}
                                to="/cart"
                                sx={{
                                    textDecoration: "none",
                                    color: "primary.main",
                                    fontSize: 13,
                                    fontWeight: 600
                                }}
                            >
                                {t("checkout.editCart")}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                flexDirection: "column",
                                gap: 2
                            }}
                        >
                            {items.map((item) => (
                                <Box
                                    key={item.productId}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1.5
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 65,
                                            height: 65,
                                            flexShrink: 0,
                                            position: "relative",
                                            borderRadius: 1,
                                            bgcolor: "action.hover",
                                            overflow: "hidden"
                                        }}
                                    >
                                        {item.image && (
                                            <Box
                                                component="img"
                                                src={item.image}
                                                alt={item.productName}
                                                sx={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "contain"
                                                }}
                                            />
                                        )}

                                        <Box
                                            sx={{
                                                position: "absolute",
                                                top: 0,
                                                right: 0,
                                                bgcolor: "primary.main",
                                                color: "#fff",
                                                width: 19,
                                                height: 19,
                                                borderRadius: "50%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                fontSize: 10,
                                                fontWeight: 700
                                            }}
                                        >
                                            {t("checkout.quantity", { count: item.count })}
                                        </Box>
                                    </Box>

                                    <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Typography
                                            fontSize={13}
                                            fontWeight={600}
                                            sx={{
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                display: "-webkit-box",
                                                WebkitLineClamp: 2,
                                                WebkitBoxOrient: "vertical"
                                            }}
                                        >
                                            {item.productName}
                                        </Typography>

                                        <Typography
                                            fontSize={11}
                                            color="text.secondary"
                                        >
                                            Quantity: {item.count}
                                        </Typography>
                                    </Box>

                                    <Typography
                                        fontSize={13}
                                        fontWeight={700}
                                        sx={{ whiteSpace: "nowrap" }}
                                    >
                                        ${Number(
                                            item.totalPrice ??
                                            item.price * item.count
                                        ).toFixed(2)}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>

                        <Divider sx={{ my: 2.5 }} />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1
                            }}
                        >
                            <Typography fontSize={13} color="text.secondary">
                                {t("checkout.subtotal")}
                            </Typography>

                            <Typography fontSize={13} fontWeight={600}>
                                ${total.toFixed(2)}
                            </Typography>
                        </Box>

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                mb: 1
                            }}
                        >
                            <Typography fontSize={13} color="text.secondary">
                                {t("checkout.shipping")}
                            </Typography>

                            <Typography fontSize={13} fontWeight={600}>
                                {t("checkout.shippingCalculated")}
                            </Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center"
                            }}
                        >
                            <Typography fontWeight={700} fontSize={17}>
                                {t("checkout.total")}
                            </Typography>

                            <Box sx={{ textAlign: "right" }}>
                                <Typography
                                    fontSize={{ xs: 25, md: 30 }}
                                    fontWeight={800}
                                    color="primary.main"
                                >
                                    ${total.toFixed(2)}
                                </Typography>

                                <Typography
                                    fontSize={10}
                                    color="text.secondary"
                                >
                                    {t("checkout.currency")}
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>

                    <Paper
                        elevation={0}
                        sx={{
                            mt: 2,
                            p: 2.5,
                            borderRadius: 2
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                mb: 2
                            }}
                        >
                            <VerifiedUserOutlinedIcon
                                color="primary"
                                sx={{ fontSize: 30 }}
                            />

                            <Box>
                                <Typography fontWeight={700} fontSize={14}>
                                    {t("checkout.visaProtected")}
                                </Typography>

                                <Typography
                                    fontSize={11}
                                    color="text.secondary"
                                >
                                    {t("checkout.paymentProtected")}
                                </Typography>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 1.5
                            }}
                        >
                            <Typography fontSize={11} color="text.secondary">
                                <VerifiedUserOutlinedIcon
                                    sx={{
                                        fontSize: 14,
                                        verticalAlign: "middle",
                                        mr: 0.5
                                    }}
                                />
                                {t("checkout.buyerProtection")}
                            </Typography>

                            <Typography fontSize={11} color="text.secondary">
                                <AutorenewIcon
                                    sx={{
                                        fontSize: 14,
                                        verticalAlign: "middle",
                                        mr: 0.5
                                    }}
                                />
                                {t("checkout.easyReturns")}
                            </Typography>

                            <Typography fontSize={11} color="text.secondary">
                                <LockOutlinedIcon
                                    sx={{
                                        fontSize: 14,
                                        verticalAlign: "middle",
                                        mr: 0.5
                                    }}
                                />
                                {t("checkout.encryptedStorage")}
                            </Typography>

                            <Typography fontSize={11} color="text.secondary">
                                <SupportAgentOutlinedIcon
                                    sx={{
                                        fontSize: 14,
                                        verticalAlign: "middle",
                                        mr: 0.5
                                    }}
                                />
                                {t("checkout.support")}
                            </Typography>
                        </Box>
                    </Paper>
                </Box>
            </Box>
        </Container>
    );
}
