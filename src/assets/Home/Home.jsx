import { Alert, Box, Button, Chip, Container, Typography } from "@mui/material";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";
import { useAuthstore } from "../../store/useAuthStore";
import CustomButton from "../../components/UI/Button/Button";
import SecondaryButton from "../../components/UI/Button/SecondaryButton";
import heroPicture from "../Pictures/heroSectionPicture.jpg"
import checkHome from "../../assets/Icons/checkhome.png"
import { useTranslation } from "react-i18next";

export default function Home() {

    const token = useAuthstore((state) => state.token)
    const { t } = useTranslation();
    return (
        <Box>
            <Box sx={{
                backgroundColor: "#F2F3FF", width: "100%", minHeight: 750,
            }}>
                <Container maxWidth="xl">
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 4,
                            minHeight: 750,
                        }}
                    >
                        <Box sx={{
                            width: "100%",
                            maxWidth: 680,
                            minHeight: 525,
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",

                        }}>
                            <Chip
                                size="small"
                                icon={
                                    <Box
                                        sx={{
                                            width: 6,
                                            height: 6,
                                            borderRadius: "50%",
                                            bgcolor: "primary.main",
                                            ml: 1,
                                        }}
                                    />
                                }
                                label={t("home.hero.badge")}
                                sx={{
                                    width: 175,
                                    height: 24,
                                    color: "primary.main",
                                    fontSize: 9,
                                    "& .MuiChip-icon": {
                                        mr: 0.5,
                                    },
                                    mb:5
                                }}
                            />
                            <Typography className="font-Primary" sx={{
                                fontSize: "56px", lineHeight: "64px",
                                letterSpacing: "-1.7px",
                            }}>
                                 {t("home.hero.title")}
                            </Typography>
                            <Typography className="font-secondery" sx={{
                                fontSize: "18px", lineHeight: "28px",
                                letterSpacing: "0px",
                            }}>
                                 {t("home.hero.description")}
                            </Typography>
                            <Box sx={{ flexDirection: "row", display: "flex", alignItems: "center", gap: 4, mt: 10 }}>
                                <CustomButton
                                    onClick={() => console.log("Shop Now")}
                                    sx={{
                                        width: 140,
                                        height: 48,
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: 2,
                                    }}
                                >
                                     {t("home.hero.shopNow")}
                                </CustomButton>
                                <SecondaryButton
                                    sx={{
                                        width: 160,
                                        height: 48,
                                        borderRadius: 2,
                                        color: "#070235"
                                    }}
                                >
                                      {t("home.hero.exploreCollection")}
                                </SecondaryButton>
                            </Box>
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-around",
                                    width: "100%",
                                    maxWidth: 512,
                                    minHeight: 102,
                                    backgroundColor: "#FFFFFF",
                                    borderRadius: 2,
                                    px: 2,
                                    mt: 4,
                                    boxShadow: "0px 4px 20px rgba(0,0,0,0.03)",
                                }}
                            >
                                <Box >
                                    <Typography
                                        sx={{
                                            fontSize: 23,
                                            fontWeight: 700,
                                            color: "#070235",
                                        }}
                                    >
                                        {t("home.hero.statistics.materialsValue")}
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: "#55545E" }}>
                                        {t("home.hero.statistics.materialsLabel")}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography
                                        sx={{
                                            fontSize: 23,
                                            fontWeight: 700,
                                            color: "#070235",
                                        }}
                                    >
                                        {t("home.hero.statistics.dispatchValue")}
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: "#55545E" }}>
                                         {t("home.hero.statistics.dispatchLabel")}
                                    </Typography>
                                </Box>
                                <Box>
                                    <Typography
                                        sx={{
                                            fontSize: 23,
                                            fontWeight: 700,
                                            color: "#070235",
                                        }}
                                    >
                                        {t("home.hero.statistics.ratingValue")}
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: "#55545E" }}>
                                            {t("home.hero.statistics.ratingLabel")}
                                    </Typography>
                                </Box>
                            </Box>

                        </Box>
                        <Box
                            sx={{
                                width: "45%",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <Box
                                sx={{
                                    position: "relative",
                                    width: "100%",
                                    maxWidth: 520,
                                    height: 600,
                                }}
                            >
                                <Box
                                    component="img"
                                    src={heroPicture}
                                    alt="IndigoStore collection"
                                    sx={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        objectPosition: "center top",
                                        borderRadius: 3,
                                    }}
                                />
                                <Box
                                    sx={{
                                        position: "absolute",
                                        bottom: 14,
                                        left: "5%",
                                        right: "5%",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: 2,
                                        p: 2,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "space-between",
                                        boxShadow: "0px 8px 25px rgba(0,0,0,0.12)",
                                    }}
                                >
                                    <Box>
                                        <Typography
                                            sx={{
                                                color: "#5145D5",
                                                fontSize: 11,
                                                fontWeight: 700,
                                                letterSpacing: 1,
                                            }}
                                        >
                                            {t("home.hero.imageCard.release")}
                                        </Typography>

                                        <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
                                           {t("home.hero.imageCard.title")}
                                        </Typography>
                                    </Box>

                                    <Box
                                        sx={{
                                            width: 40,
                                            height: 40,
                                            backgroundColor: "#100A3D",
                                            color: "#FFFFFF",
                                            borderRadius: 2,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            fontSize: 24,
                                        }}
                                    >
                                        ↗
                                    </Box>
                                </Box>
                                <Box
                                    sx={{
                                        position: "absolute",
                                        bottom: -30,
                                        left: -20,
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: 2,
                                        p: 1.5,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1.5,
                                        boxShadow: "0px 8px 25px rgba(0,0,0,0.12)",
                                        zIndex: 2,
                                    }}
                                >
                                    <Box
                                        component="img"
                                        src={checkHome}
                                        alt="Badge icon"
                                        sx={{
                                            width: 24,
                                            height: 24,
                                            objectFit: "contain",
                                        }}
                                    />

                                    <Box>
                                        <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                                              {t("home.hero.imageCard.crafted")}
                                        </Typography>

                                        <Typography sx={{ fontSize: 12, color: "#666" }}>
                                            {t("home.hero.imageCard.subtitle")}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Container>
            </Box>
            {token ? <Alert severity="success">Welcome Back</Alert> : ''}
            <Categories />
            <Products />


        </Box>
    )
}