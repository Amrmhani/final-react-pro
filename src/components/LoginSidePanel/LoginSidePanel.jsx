
import {
    Box,
    Stack,
    Typography,
    Paper,
    Chip,
} from "@mui/material";

import registerpicture from "../../assets/Pictures/register.png";
import Logo from "../../assets/Icons/Logo.png";
import ShieldIcon from "../../assets/Icons/Login-shield.png";
import LockIcon from "../../assets/Icons/lock-icon.png";

const LoginSidePanel = () => {
    return (
        <Box
            sx={{
                width: "100%",
                minHeight: { xs: 270, sm: 320, md: 535 },
                height: { xs: "auto", md: "100%" },
                boxSizing: "border-box",
                p: { xs: 2.5, sm: 3, md: 6 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                color: "#FFFFFF",
                borderRadius: { xs: 0, md: 2 },
                background: `
            radial-gradient(
                ellipse at 15% 10%,
                rgba(93, 83, 190, 0.35),
                transparent 45%
            ),
            radial-gradient(
                ellipse at 90% 85%,
                rgba(63, 56, 145, 0.28),
                transparent 40%
            ),
            #1E1B4B
        `,
            }}
        >
            <Stack
                direction={{ xs: "row", md: "column" }}
                alignItems={{ xs: "center", md: "flex-start" }}
                justifyContent={{ xs: "space-between", md: "flex-start" }}
                sx={{
                    gap: { xs: 1, md: 2 },
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1.2}>
                    <Box
                        sx={{
                            width: 30,
                            height: 30,
                            bgcolor: "#5146DF",
                            borderRadius: 1,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 22,
                            fontWeight: "bold",
                        }}
                    >
                        <Box
                            component="img"
                            src={Logo}
                            alt="Logo"
                            sx={{
                                height: 30,
                                width: 30,
                                position: "relative",
                                top: 2,
                            }}
                        />
                    </Box>

                    <Box>
                        <Typography
                            className="font-Primary"
                            sx={{
                                fontSize: 15,
                                fontWeight: 700,
                            }}
                        >
                            IndigoStore
                        </Typography>

                        <Typography
                            className="font-secondery"
                            sx={{
                                fontSize: 9,
                                letterSpacing: 0.8,
                                color: "#C4C1FB",
                            }}
                        >
                            CURATED RESERVE
                        </Typography>
                    </Box>
                </Stack>

                <Chip
                    size="small"
                    icon={
                        <Box
                            sx={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                bgcolor: "#6860EF",
                                ml: 1,
                            }}
                        />
                    }
                    label="Curated Catalog v4.2"
                    sx={{
                        width: 175,
                        height: 24,
                        color: "#C4C1FB",
                        fontSize: 9,
                        "& .MuiChip-icon": {
                            mr: 0.5,
                        },
                    }}
                />
            </Stack>

            <Box
                sx={{
                    width: "100%",
                    maxWidth: 532,
                    display: "flex",
                    flexDirection: "column",
                    mt: { xs: 4, sm: 5, md: 10 },
                }}
            >
                <Typography
                    className="font-Primary"
                    component="h1"
                    sx={{
                        fontSize: {
                            xs: 28,
                            sm: 36,
                            md: 56,
                        },
                        lineHeight: 1.12,
                        letterSpacing: {
                            xs: "-0.5px",
                            sm: "-1px",
                            md: "-1.68px",
                        },
                        fontWeight: 750,
                    }}
                >
                    Everything you need,

                    <Box
                        className="font-Primary"
                        component="span"
                        sx={{
                            display: "block",
                            color: "#AAA5F5",
                        }}
                    >
                        in one place.
                    </Box>
                </Typography>

                <Typography
                    className="font-Primary"
                    sx={{
                        mt: {
                            xs: 1.5,
                            sm: 2,
                            md: 2,
                            lg: 2,
                        },
                        width: "100%",
                        maxWidth: {
                            xs: "100%",
                            sm: 450,
                            md: 500,
                            lg: 500,
                        },
                        color: "#BDBCE0",
                        fontSize: {
                            xs: 12,
                            sm: 14,
                            md: 16,
                            lg: 18,
                        },
                        lineHeight: {
                            xs: 1.5,
                            sm: 1.6,
                            md: 1.6,
                            lg: 1.65,
                        },
                        fontWeight: 400,

                    }}
                >
                    Join IndigoStore today. Secure authentication keeps
                    your orders, curations, and payment methods protected
                    with end-to-end encryption.
                </Typography>
            </Box>

            <Paper
                elevation={0}
                sx={{
                    mt: {
                        xs: 2,
                        sm: 2.5,
                        md: 3,
                    },
                    p: {
                        xs: 1.2,
                        sm: 1.5,
                        md: 1.8,
                    },
                    width: "100%",
                    maxWidth: {
                        xs: "100%",
                        sm: 370,
                        md: 370,
                    },
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    gap: {
                        xs: 1,
                        sm: 1.2,
                        md: 1.5,
                    },
                    bgcolor: "rgba(255,255,255,0.07)",
                    borderRadius: 2,
                    color: "#FFFFFF",
                }}
            >
                <Box
                    sx={{
                        width: {
                            xs: 40,
                            sm: 44,
                            md: 48,
                        },
                        height: {
                            xs: 40,
                            sm: 44,
                            md: 48,
                        },
                        flexShrink: 0,
                        borderRadius: 1,
                        overflow: "hidden",
                    }}
                >
                    <Box
                        component="img"
                        src={registerpicture}
                        alt="Autonomous Sync"
                        sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                        }}
                    />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{ flexWrap: "wrap" }}
                    >
                        <Typography
                            className="font-secondery"
                            sx={{
                                fontSize: {
                                    xs: 9,
                                    sm: 10,
                                    md: 10,
                                },
                                fontWeight: 700,
                                color: "#C6C4E5",
                                letterSpacing: 0.66,
                            }}
                        >
                            Architectural Essentials
                        </Typography>


                    </Stack>

                    <Typography
                        className="font-Primary"
                        sx={{
                            fontSize: {
                                xs: 10,
                                sm: 11,
                                md: 11,
                            },
                            fontWeight: 600,
                            mt: 0.5,
                        }}
                    >
                        New Spring allocation ready for dispatch
                    </Typography>


                </Box>
            </Paper>
            <Stack
                direction="row"
                spacing={{ xs: 1, sm: 1.5, md: 1.5 }}
                sx={{
                    mt: "auto",
                    pt: { xs: 2, sm: 2.5, md: 3 },
                    flexWrap: "wrap",
                    gap: { xs: 1, sm: 1.2, md: 1 },
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: { xs: 0.7, sm: 1 },
                        px: { xs: 1, sm: 1.5 },
                        py: { xs: 0.6, sm: 0.8 },
                        borderRadius: 2,
                        bgcolor: "rgba(255,255,255,0.09)",
                    }}
                >
                    <Box
                        component="img"
                        src={ShieldIcon}
                        alt="Verified Security"
                        sx={{
                            width: { xs: 13, sm: 16 },
                            height: { xs: 13, sm: 16 },
                            objectFit: "contain",
                        }}
                    />

                    <Typography
                        className="font-secondery"
                        sx={{
                            fontSize: { xs: 10, sm: 11, md: 12 },
                            color: "#FFFFFF",
                        }}
                    >
                        Verified Security
                    </Typography>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: { xs: 0.7, sm: 1 },
                        px: { xs: 1, sm: 1.5 },
                        py: { xs: 0.6, sm: 0.8 },
                        borderRadius: 2,
                        bgcolor: "rgba(255,255,255,0.09)",
                    }}
                >
                    <Box
                        component="img"
                        src={LockIcon}
                        alt="Encrypted Sessions"
                        sx={{
                            width: { xs: 13, sm: 16 },
                            height: { xs: 13, sm: 16 },
                            objectFit: "contain",
                        }}
                    />

                    <Typography
                        className="font-secondery"
                        sx={{
                            fontSize: { xs: 10, sm: 11, md: 12 },
                            color: "#FFFFFF",
                        }}
                    >
                        End-to-end encrypted sessions
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
};

export default LoginSidePanel;
