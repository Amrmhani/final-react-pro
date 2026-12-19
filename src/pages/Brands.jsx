
import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Typography,
} from "@mui/material";

import useBrands from "../hooks/useBrands";

export default function Brands() {

    const { data: brands, isPending, isError } = useBrands();

    if (isPending) {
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
                    Failed to load brands.
                </Alert>
            </Container>
        );
    }

    return (
        <Container
            maxWidth={false}
            sx={{ px: { xs: 3, md: 6, lg: 7 }, my: 8 }}
        >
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
                    DISCOVER OUR BRANDS
                </Typography>

                <Typography
                    component="h1"
                    sx={{
                        fontSize: { xs: 28, md: 36 },
                        fontWeight: 700,
                        color: "text.primary",
                        mb: 1,
                    }}
                >
                    Explore Our Brands
                </Typography>

                <Typography color="text.secondary" fontSize={14}>
                    Discover products from your favorite brands.
                </Typography>
            </Box>

            {brands?.length === 0 ? (
                <Typography
                    textAlign="center"
                    color="text.secondary"
                    sx={{ py: 8 }}
                >
                    No brands available.
                </Typography>
            ) : (
                <Box
                    sx={{
                        display: "grid",
                        gap: 3,
                        gridTemplateColumns: {
                            xs: "repeat(2, 1fr)",
                            sm: "repeat(3, 1fr)",
                            md: "repeat(4, 1fr)",
                        },
                    }}
                >
                    {brands?.map((brand) => (
                        <Box
                            key={brand.id}
                            sx={{
                                border: "1px solid",
                                borderColor: "divider",
                                borderRadius: 2,
                                overflow: "hidden",
                                p: 2,
                                textAlign: "center",
                            }}
                        >
                            <Box
                                component="img"
                                src={brand.image}
                                alt={brand.name}
                                sx={{
                                    width: "100%",
                                    height: 150,
                                    objectFit: "contain",
                                    mb: 2,
                                }}
                            />

                            <Typography fontWeight={700}>
                                {brand.name}
                            </Typography>

                            <Typography
                                fontSize={13}
                                color="text.secondary"
                                mt={0.5}
                            >
                                {brand.productsCount} Products
                            </Typography>
                        </Box>
                    ))}
                </Box>
            )}
        </Container>
    );
}
