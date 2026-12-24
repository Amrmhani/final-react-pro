
import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Typography,
    Divider,
} from "@mui/material";

import { useParams } from "react-router-dom";
import useBrands from "../hooks/useBrands";
import useBrandProducts from "../hooks/useBrandProducts";
import ProductCard from "../components/Products/ProductCard";
import { useTranslation } from "react-i18next";

export default function BrandDetails() {

    const { t } = useTranslation();
    const { brandId } = useParams();

    const {
        data: brands,
        isPending: brandsLoading,
        isError: brandsError,
    } = useBrands();

    const {
        data: products,
        isPending: productsLoading,
        isError: productsError,
    } = useBrandProducts(brandId);

    const brand = brands?.find(
        (item) => item.id === Number(brandId)
    );

    if (brandsLoading || productsLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", my: 12 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (brandsError || productsError) {
        return (
            <Container sx={{ my: 8 }}>
                <Alert severity="error">
                    {t("brandDetails.loadingError")}
                </Alert>
            </Container>
        );
    }

    if (!brand) {
        return (
            <Container sx={{ my: 8 }}>
                <Alert severity="warning">
                    {t("brandDetails.notFound")}
                </Alert>
            </Container>
        );
    }

    return (
        <Container
            maxWidth={false}
            sx={{
                px: { xs: 3, md: 6, lg: 7 },
                my: { xs: 5, md: 8 },
            }}
        >

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: { xs: 3, md: 6 },
                    flexDirection: { xs: "column", sm: "row" },
                    p: { xs: 3, md: 5 },
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 3,
                    mb: 7,
                }}
            >
                <Box
                    sx={{
                        width: { xs: 150, md: 200 },
                        height: { xs: 120, md: 150 },
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#FFFFFF",
                        borderRadius: 2,
                    }}
                >
                    <Box
                        component="img"
                        src={brand.image}
                        alt={brand.name}
                        sx={{
                            width: "90%",
                            height: "90%",
                            objectFit: "contain",
                        }}
                    />
                </Box>

                <Box sx={{ textAlign: { xs: "center", sm: "left" } }}>
                    <Typography
                        sx={{
                            color: "primary.main",
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: 1,
                            mb: 1,
                        }}
                    >
                        {t("brandDetails.eyebrow")}
                    </Typography>

                    <Typography
                        component="h1"
                        sx={{
                            fontSize: { xs: 28, md: 38 },
                            fontWeight: 700,
                            color: "text.primary",
                            mb: 1,
                        }}
                    >
                        {brand.name}
                    </Typography>

                    <Typography color="text.secondary" fontSize={14}>
                        {t("brandDetails.description", { brand: brand.name })}
                    </Typography>

                    <Typography
                        sx={{
                            mt: 2,
                            color: "primary.main",
                            fontWeight: 700,
                            fontSize: 14,
                        }}
                    >
                        {t("brandDetails.productsCount", {
                            count: brand.productsCount
                        })}
                    </Typography>
                </Box>
            </Box>


            <Box sx={{ mb: 4 }}>
                <Typography
                    sx={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "primary.main",
                        letterSpacing: 0.6,
                        mb: 1,
                    }}
                >
                    {t("brandDetails.discover")}
                </Typography>

                <Typography
                    component="h2"
                    sx={{
                        fontSize: { xs: 25, md: 32 },
                        fontWeight: 700,
                        color: "text.primary",
                    }}
                >
                    {t("brandDetails.productsTitle", { brand: brand.name })}
                </Typography>

                <Typography
                    color="text.secondary"
                    fontSize={14}
                    sx={{ mt: 1 }}
                >
                    {t("brandDetails.productsDescription", {
                        brand: brand.name
                    })}
                </Typography>
            </Box>

            <Divider sx={{ mb: 4 }} />

            {products?.length === 0 ? (
                <Typography
                    textAlign="center"
                    color="text.secondary"
                    sx={{ py: 8 }}
                >
                   {t("brandDetails.empty")}
                </Typography>
            ) : (
                <Box
                    sx={{
                        display: "grid",
                        gap: 2,
                        gridTemplateColumns: {
                            xs: "repeat(2, 1fr)",
                            sm: "repeat(3, 1fr)",
                            md: "repeat(4, 1fr)",
                        },
                    }}
                >
                    {products?.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}
                </Box>
            )}
        </Container>
    );
}
