import { Alert, Box, Button, Chip, Container, Typography } from "@mui/material";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";
import { useAuthstore } from "../../store/useAuthStore";
import CustomButton from "../../components/UI/Button/Button";
import SecondaryButton from "../../components/UI/Button/SecondaryButton";
import heroPicture from "../Pictures/heroSectionPicture.jpg"
import checkHome from "../../assets/Icons/checkhome.png"

export default function Home() {

    const token = useAuthstore((state) => state.token)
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
                                label="AUTUMN / WINTER 2025 ATELIER"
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
                                Curated Essentials,
                                Refined for Everyday
                                Living.
                            </Typography>
                            <Typography className="font-secondery" sx={{
                                fontSize: "18px", lineHeight: "28px",
                                letterSpacing: "0px",
                            }}>
                                Discover architectural silhouettes, sustainable wools, and artisanal
                                homeware crafted with meticulous precision.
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
                                    Shop Now
                                </CustomButton>
                                <SecondaryButton
                                    sx={{
                                        width: 160,
                                        height: 48,
                                        borderRadius: 2,
                                        color: "#070235"
                                    }}
                                >
                                    Explore Collection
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
                                        100%
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: "#55545E" }}>
                                        Traceable Materials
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
                                        48h
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: "#55545E" }}>
                                        Express Dispatch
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
                                        4.9/5
                                    </Typography>

                                    <Typography sx={{ fontSize: 12, color: "#55545E" }}>
                                        Atelier Rating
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
                                            ATELIER RELEASE 04
                                        </Typography>

                                        <Typography sx={{ fontSize: 16, fontWeight: 700 }}>
                                            The Midnight Sculpted Series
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
                                            Crafted in Italy & Japan
                                        </Typography>

                                        <Typography sx={{ fontSize: 12, color: "#666" }}>
                                            Limited batch releases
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