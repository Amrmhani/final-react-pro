
import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Typography,
} from "@mui/material";

import { useParams } from "react-router-dom";
import useCollection from "../hooks/useCollection";
import ProductCard from "../components/Products/ProductCard";
import { useCategories } from "../hooks/useCategories";
import { useTranslation } from "react-i18next";
export default function Collections() {

    const { categoryId } = useParams();

    const { t } = useTranslation();

    const { data: categories } = useCategories();
    const currentCategory = categories?.find(
        (category) => String(category.id) === String(categoryId)
    );
    const {
        data: products,
        isLoading,
        isError,
    } = useCollection(categoryId);

    if (isLoading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", my: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return (
            <Container sx={{ my: 8 }}>
                <Alert severity="error">
                    {t("collections.loadingError")}
                </Alert>
            </Container>
        );
    }

    return (
        <Container maxWidth={false} sx={{ px: { xs: 3, md: 6, lg: 7 }, my: 8 }}>

            <Box sx={{ mb: 5 }}>
                <Typography
                    sx={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "primary.main",
                        letterSpacing: 0.55,
                        mb: 1,
                    }}
                >
                    {t("collections.eyebrow")}
                </Typography>

                <Typography
                    component="h1"
                    sx={{
                        fontSize: { xs: 28, md: 36 },
                        fontWeight: 700,
                        color: "text.primary",
                    }}
                >
                    {currentCategory
                        ? t("collections.title", { name: currentCategory.name })
                        : t("collections.defaultTitle")}
                </Typography>

                <Typography sx={{ color: "text.secondary", mt: 1 }}>
                    {t("collections.description")}
                </Typography>
            </Box>

            {products?.length === 0 ? (
                <Typography
                    textAlign="center"
                    color="text.secondary"
                    sx={{ py: 8 }}
                >
                   {t("collections.empty")}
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
