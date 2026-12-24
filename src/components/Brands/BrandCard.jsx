
import { Box, Card, CardActionArea, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

export default function BrandCard({ brand }) {

    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <Card
            sx={{
                borderRadius: 2,
                boxShadow: "none",
                border: "1px solid",
                borderColor: "divider",
                overflow: "hidden",
                transition: "all 0.3s ease",
                "&:hover": {
                    borderColor: "primary.main",
                    transform: "translateY(-5px)",
                    boxShadow: 2,
                },
            }}
        >
            <CardActionArea
                onClick={() => navigate(`/brands/${brand.id}`)}
                sx={{ p: 2 }}
            >
                <Box
                    sx={{
                        height: 150,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "#FFFFFF",
                        borderRadius: 1,
                        mb: 2,
                    }}
                >
                    <Box
                        component="img"
                        src={brand.image}
                        alt={brand.name}
                        sx={{
                            width: "85%",
                            height: "85%",
                            objectFit: "contain",
                        }}
                    />
                </Box>

                <Typography
                    sx={{
                        fontSize: 17,
                        fontWeight: 700,
                        color: "text.primary",
                        textAlign: "center",
                        mb: 0.5,
                    }}
                >
                    {brand.name}
                </Typography>

                <Typography
                    sx={{
                        fontSize: 13,
                        color: "text.secondary",
                        textAlign: "center",
                    }}
                >
                    {t("brandsCard.productsCount", {
                        count: brand.productsCount
                    })}
                </Typography>

            </CardActionArea>
        </Card>
    );
}
