import {
    Box,
    Container,
    Typography,
    Link,
} from "@mui/material";

import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import PublicIcon from "@mui/icons-material/Public";
import Logo from "../../assets/Icons/IndigoStoreLogo.png";

import react from 'react';

export default function Footer() {
    const footerSections = [
        {
            title: "Shop",
            links: [
                "All Products",
                "Clothing",
                "Wishlist",
                "Cart",
            ],
        },
        {
            title: "Help",
            links: [
                "Help Center",
                "Order Tracking",
                "Shipping & Delivery",
                "Returns & Refunds",
                "Contact Support",
            ],
        },
        {
            title: "Company",
            links: [
                "About Us",
                "Careers",
                "Sustainability",
                "Press & Media",
            ],
        },
        {
            title: "Legal",
            links: [
                "Terms of Service",
                "Privacy Policy",
                "Cookie Preferences",
            ],
        },
    ];

    return (
        <Box
            component="footer"
            sx={{
                backgroundColor: "background.accent",
                width: "100%",
                py: { xs: 5, md: 8 },
            }}
        >
            <Container maxWidth="xl">
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 4,
                        flexWrap: "wrap",
                        mb: 5,
                    }}
                >
                    <Box
                        sx={{
                            flex: "1 1 280px",
                            minWidth: 220,
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1,
                                mb: 2,
                            }}
                        >
                            <Box
                                component="img"
                                src={Logo}
                                alt="IndigoStore Logo"
                                sx={{
                                    width: { xs: 34, md: 40 },
                                    height: { xs: 34, md: 40 },
                                    objectFit: "contain",
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: 20,
                                    fontWeight: 700,
                                    color: "text.tertiary",
                                }}
                            >
                                IndigoStore
                            </Typography>
                        </Box>

                        <Typography
                            sx={{
                                fontSize: 14,
                                color: "text.secondary",
                                mb: 2.5,
                            }}
                        >
                            Everything you need, in one place.
                        </Typography>

                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 1.5,
                                color: "text.secondary",
                            }}
                        >
                            <CameraAltOutlinedIcon
                                sx={{ fontSize: 19, cursor: "pointer" }}
                            />
                            <ShareOutlinedIcon
                                sx={{ fontSize: 19, cursor: "pointer" }}
                            />
                            <PublicIcon
                                sx={{ fontSize: 19, cursor: "pointer" }}
                            />
                        </Box>
                    </Box>

                    {footerSections.map((section) => (
                        <Box
                            key={section.title}
                            sx={{
                                flex: "1 1 130px",
                                minWidth: 120,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 14,
                                    fontWeight: 700,
                                    color: "text.primary",
                                    mb: 1.2,
                                }}
                            >
                                {section.title}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 0.8,
                                }}
                            >
                                {section.links.map((link) => (
                                    <Link
                                        key={link}
                                        href="#"
                                        underline="none"
                                        sx={{
                                            fontSize: 13,
                                            color: "text.secondary",
                                            width: "fit-content",
                                            transition: "0.2s",
                                            "&:hover": {
                                                color: "#5145D5",
                                            },
                                        }}
                                    >
                                        {link}
                                    </Link>
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>

                <Box
                    sx={{
                        backgroundColor: "background.paper",
                        borderRadius: 2,
                        px: { xs: 2, md: 3 },
                        py: 2.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        flexWrap: "wrap",
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 12,
                            color: "text.secondary",
                        }}
                    >
                        © 2025 IndigoStore. All rights reserved.
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: 12,
                                color: "text.secondary",
                            }}
                        >
                            Accepted Payment:
                        </Typography>

                        <Box
                            sx={{
                                backgroundColor: "background.accent",
                                borderRadius: 1,
                                px: 1.5,
                                py: 0.5,
                            }}
                        >
                            <Typography
                                sx={{
                                    fontSize: 19,
                                    fontWeight: 900,
                                    fontStyle: "italic",
                                    color: "text.tertiary",
                                }}
                            >
                                VISA
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}