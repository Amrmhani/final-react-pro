
import {
    Box,
    Stack,
    Typography,
    Paper,
    Chip,
} from "@mui/material";

import registerpicture from "../../assets/Pictures/register.png";
import Logo from "../../assets/Icons/Logo.png";
import { useTranslation } from "react-i18next";


const ResetPasswordSidePanel = () => {
    const { t } = useTranslation();
    return (

        <Box
            sx={{
                width: "100%",
                minHeight: { xs: "auto", md: 710 },
               height: { xs: "auto", md: "100%" },
                boxSizing: "border-box",
                p: { xs: 0, md: 6 },
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-start",
                color: "#FFFFFF",
                borderRadius: { xs: 0, md: 2 },
                background: {
                    xs: "transparent",
                    md: `
                radial-gradient(ellipse at 15% 10%, rgba(93, 83, 190, 0.35), transparent 45%),
                radial-gradient(ellipse at 90% 85%, rgba(63, 56, 145, 0.28), transparent 40%),
                #1E1B4B
            `,
                },
            }}
        >
            <Box
                sx={{
                    display: { xs: "flex", md: "none" },
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    width: "100%",
                    minHeight: 92,
                    px: 2,
                    py: 2,
                    boxSizing: "border-box",
                    backgroundColor: "#1E1B4B",
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1}>
                    <Box
                        sx={{
                            width: 36,
                            height: 36,
                            bgcolor: "#302B70",
                            border: "1px solid rgba(255,255,255,0.12)",
                            borderRadius: 1.5,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <Box
                            component="img"
                            src={Logo}
                            alt="Logo"
                            sx={{
                                width: 23,
                                height: 23,
                                objectFit: "contain",
                            }}
                        />
                    </Box>

                    <Box>
                        <Typography
                            className="font-Primary"
                            sx={{
                                fontSize: 14,
                                fontWeight: 700,
                                color: "#FFFFFF",
                                lineHeight: 1.3,
                            }}
                        >
                            IndigoStore
                        </Typography>

                        <Typography
                            className="font-secondery"
                            sx={{
                                fontSize: 10,
                                fontWeight: 700,
                                color: "#AAA5F5",
                                lineHeight: 1.3,
                                maxWidth: 105,
                            }}
                        >
                            {t("resetPassword.sidePanel.verifiedSecurity")}
                        </Typography>
                    </Box>
                </Stack>

                <Chip
                    size="small"
                    label={t("resetPassword.sidePanel.accountRecovery")}
                    sx={{
                        color: "#FFFFFF",
                        backgroundColor: "rgba(255,255,255,0.12)",
                        border: "1px solid rgba(255,255,255,0.12)",
                        fontSize: 10,
                        fontWeight: 600,
                        maxWidth: 165,
                        "& .MuiChip-label": {
                            px: 1,
                            whiteSpace: "nowrap",
                        },
                    }}
                />
            </Box>
            <Box
                sx={{
                    display: { xs: "none", md: "flex" },
                    flexDirection: "column",
                    flex: 1,
                    minWidth: 0,
                    minHeight: { md: 710 },
                    height: "100%",
                    p: { md: 0 },
                    boxSizing: "border-box",
                }}
            >
                <Stack
                    direction="column"
                    sx={{
                        alignItems: "flex-start",
                        gap: 2,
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
                                {t("resetPassword.sidePanel.curatedReserve")}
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
                        label={t("resetPassword.sidePanel.catalog")}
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
                        mt: 10,
                    }}
                >
                    <Typography
                        className="font-Primary"
                        component="h1"
                        sx={{
                            fontSize: 56,
                            lineHeight: 1.12,
                            letterSpacing: "-1.68px",
                            fontWeight: 750,
                        }}
                    >
                        {t("resetPassword.sidePanel.heading")}

                        <Box
                            className="font-Primary"
                            component="span"
                            sx={{
                                display: "block",
                                color: "#AAA5F5",
                            }}
                        >
                            {t("resetPassword.sidePanel.headingHighlight")}
                        </Box>
                    </Typography>

                    <Typography
                        className="font-Primary"
                        sx={{
                            mt: 2,
                            width: "100%",
                            maxWidth: 500,
                            color: "#BDBCE0",
                            fontSize: 18,
                            lineHeight: 1.65,
                            fontWeight: 400,
                        }}
                    >
                        {t("resetPassword.sidePanel.description")}
                    </Typography>
                </Box>

                <Paper
                    elevation={0}
                    sx={{
                        mt: 3,
                        p: 1.8,
                        maxWidth: 370,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        bgcolor: "rgba(255,255,255,0.07)",
                        borderRadius: 2,
                        color: "#FFFFFF",
                    }}
                >
                    <Box
                        sx={{
                            width: 48,
                            height: 48,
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
                                    fontSize: 10,
                                    fontWeight: 700,
                                    color: "#C6C4E5",
                                    letterSpacing: 0.66,
                                }}
                            >
                                {t("resetPassword.sidePanel.architecturalEssentials")}
                            </Typography>


                        </Stack>

                        <Typography
                            className="font-Primary"
                            sx={{
                                fontSize: 11,
                                fontWeight: 600,
                                mt: 0.5,
                            }}
                        >
                            {t("resetPassword.sidePanel.allocation")}
                        </Typography>


                    </Box>
                </Paper>
                <Box
                    sx={{
                        mt: "auto",
                        pt: 3,
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 2,
                    }}
                >
                    <Typography
                        className="font-secondery"
                        sx={{
                            fontSize: 12,
                            color: "#8885C5",
                        }}
                    >
                        {t("resetPassword.sidePanel.copyright")}
                    </Typography>

                    <Stack
                        direction="row"
                        spacing={2.5}
                        sx={{
                            flexWrap: "wrap",
                        }}
                    >
                        <Typography
                            className="font-secondery"
                            sx={{
                                fontSize: 12,
                                color: "#8885C5",
                                cursor: "pointer",
                            }}
                        >
                            {t("resetPassword.sidePanel.privacyPolicy")}
                        </Typography>

                        <Typography
                            className="font-secondery"
                            sx={{
                                fontSize: 12,
                                color: "#8885C5",
                                cursor: "pointer",
                            }}
                        >
                            {t("resetPassword.sidePanel.securityProtocol")}
                        </Typography>
                    </Stack>
                </Box>
            </Box>
        </Box>
    );
};

export default ResetPasswordSidePanel;
