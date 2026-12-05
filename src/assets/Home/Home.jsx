import { Alert, Box, Button, Chip, Container, Typography } from "@mui/material";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";
import { useAuthstore } from "../../store/useAuthStore";
import CustomButton from "../../components/UI/Button/Button";

export default function Home() {

    const token = useAuthstore((state) => state.token)
    return (
        <Box>
            <Box sx={{
                backgroundColor: "#F2F3FF", width: "100%", minHeight: 750,
            }}>
                <Container maxWidth="xl">
                    <Box sx={{ width: 680, height: 525 }}>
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
                        <Box sx={{ flexDirection: "row" }}>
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
                            <Button sx={{
                                width: 180,
                                height: 48,
                                px:4,
                                py:1.5
                            }}>
                              Explore Collections
                            </Button>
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