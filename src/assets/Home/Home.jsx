import { Alert, Box, Button, Chip, Container, Typography } from "@mui/material";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";
import { useAuthstore } from "../../store/useAuthStore";
import { useTranslation } from "react-i18next";
import HeroSection from "../../components/HeroSection/HeroSection";
import ManifestoSection from "../../components/ManifestoSection/ManifestoSection";

export default function Home() {

    const token = useAuthstore((state) => state.token)
    const { t } = useTranslation();
    return (
        <Box>
            <HeroSection />
            {token ? <Alert severity="success">Welcome Back</Alert> : ''}
            <Categories />
            <Products />
            <ManifestoSection />

        </Box>
    )
}