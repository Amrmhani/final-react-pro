
import React from "react";
import {
    Box,
    Button,
    Divider,
    Paper,
    Typography
} from "@mui/material";

import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function CartSummary({ total }) {
   
    const { t } = useTranslation();
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 3,
                border: 1,
                borderColor: "divider",
                position: "sticky",
                top: 24,
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 2.5,
                }}
            >
                <ShoppingBagOutlinedIcon
                    sx={{
                        color: "primary.main",
                        fontSize: 27,
                    }}
                />

                <Typography
                    variant="h6"
                    fontWeight={700}
                    color="text.primary"
                >
                    {t("cartSummary.orderSummary")}
                </Typography>
            </Box>

            <Divider sx={{ mb: 2.5 }} />

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                }}
            >
                <Typography color="text.secondary" fontSize={14}>
                    {t("cartSummary.subtotal")}
                </Typography>

                <Typography fontWeight={600} fontSize={14}>
                    ${Number(total || 0).toFixed(2)}
                </Typography>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <LocalShippingOutlinedIcon
                        sx={{ fontSize: 17, color: "text.secondary" }}
                    />

                    <Typography color="text.secondary" fontSize={14}>
                        {t("cartSummary.shipping")}
                    </Typography>
                </Box>

                <Typography fontSize={13} color="success.main" fontWeight={600}>
                    {t("cartSummary.shippingCalculated")}
                </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography fontWeight={700} fontSize={16}>
                    {t("cartSummary.total")}
                </Typography>

                <Typography
                    fontSize={25}
                    fontWeight={800}
                    color="primary.main"
                >
                    ${Number(total || 0).toFixed(2)}
                </Typography>
            </Box>

            <Button
                component={Link}
                to="/checkout"
                variant="contained"
                fullWidth
                endIcon={<ArrowForwardIcon />}
                sx={{
                    py: 1.5,
                    borderRadius: 2,
                    fontWeight: 700,
                    fontSize: 15,
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": {
                        boxShadow: 2,
                    },
                }}
            >
                {t("cartSummary.proceedToCheckout")}
            </Button>

            
        </Paper>
    );
}
