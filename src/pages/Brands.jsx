
import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Typography,
} from "@mui/material";

import useBrands from "../hooks/useBrands";
import BrandCard from "../components/Brands/BrandCard";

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
                        <BrandCard key={brand.id} brand={brand} />
                    ))}
                </Box>
            )}
        </Container>
    );
}
