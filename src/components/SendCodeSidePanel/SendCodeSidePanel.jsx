
import { Box, Stack, Typography } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import Logo from "../../assets/Icons/Logo.png";
import { useTranslation } from "react-i18next";

export default function SendCodeSidePanel() {
    const { t } = useTranslation();
    return (
        <>

            <Box
                sx={{
                    display: { xs: "flex", sm: "none" },
                    width: "100%",
                    minHeight: 82,
                    boxSizing: "border-box",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                    p: 1.5,
                    borderRadius: 2,
                    backgroundColor: "#1E1B4B",
                }}
            >
                <Stack direction="row" alignItems="center" spacing={1}>
                    <Box
                        component="img"
                        src={Logo}
                        alt="Logo"
                        sx={{ width: 44, height: 44, objectFit: "contain" }}
                    />

                    <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#FFFFFF" }}>
                            IndigoStore
                        </Typography>
                        <Typography sx={{ fontSize: 9, color: "#8D8AB9" }}>
                            {t("sendCode.sidePanel.authentication")}
                        </Typography>
                    </Box>
                </Stack>

                <Box sx={{ textAlign: "right" }}>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                        <LockOutlinedIcon sx={{ fontSize: 13, color: "#D5D2FF" }} />
                        <Typography sx={{ fontSize: { xs: 9, sm: 11 }, fontWeight: 700, color: "#FFFFFF" }}>
                            {t("sendCode.sidePanel.hardwareEncrypted")}
                        </Typography>
                    </Stack>

                    <Typography sx={{ fontSize: 9, color: "#8D8AB9" }}>
                       {t("sendCode.sidePanel.gateway")}
                    </Typography>
                </Box>
            </Box>

            <Box
                sx={{
                    width: "100%",
                    minHeight: { xs: 560, sm: 650, md: 727 },
                    height: "100%",
                    boxSizing: "border-box",
                    p: {
                        xs: 3,
                        sm: 4,
                        md: 6,
                    },
                    display: { xs: "none", sm: "flex" },
                    flexDirection: "column",
                    justifyContent: "space-between",
                    color: "#FFFFFF",
                    borderRadius: 2,
                    overflow: "hidden",
                    position: "relative",
                    background: `
                    radial-gradient(
                        circle at 15% 10%,
                        rgba(91, 79, 190, 0.35),
                        transparent 40%
                    ),
                    radial-gradient(
                        circle at 100% 100%,
                        rgba(78, 69, 213, 0.35),
                        transparent 35%
                    ),
                    #1E1B4B
                `,
                }}
            >
                <Box>
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                    >
                        <Box
                            component="img"
                            src={Logo}
                            alt="Logo"
                            sx={{
                                height: 44,
                                width: 44,
                                position: "relative",
                                top: 2,
                                flexShrink: 0,
                                objectFit: "contain",
                            }}
                        />

                        <Box>
                            <Typography
                                className="font-Primary"
                                sx={{
                                    fontSize: 18,
                                    fontWeight: 700,
                                    lineHeight: 1.2,
                                }}
                            >
                                IndigoStore
                            </Typography>

                            <Typography
                                className="font-secondery"
                                sx={{
                                    fontSize: 10,
                                    letterSpacing: 0.8,
                                    color: "#8D8AB9",
                                    mt: 0.3,
                                }}
                            >
                                {t("sendCode.sidePanel.authentication")}
                            </Typography>
                        </Box>
                    </Stack>

                    <Typography
                        className="font-secondery"
                        sx={{
                            mt: 2.5,
                            fontSize: {
                                xs: 12,
                                sm: 13,
                                md: 14,
                            },
                            color: "#8D8AB9",
                            lineHeight: 1.6,
                        }}
                    >
                        {t("sendCode.sidePanel.description")}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        flex: 1,
                        py: 4,
                    }}
                >
                    <Box
                        sx={{
                            width: {
                                xs: 210,
                                sm: 240,
                                md: 250,
                            },
                            height: {
                                xs: 210,
                                sm: 240,
                                md: 250,
                            },
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Box
                            sx={{
                                position: "absolute",
                                inset: 0,
                                border: "1px dashed rgba(78,69,213,0.65)",
                                borderRadius: "50%",
                            }}
                        />

                        <Box
                            sx={{
                                position: "absolute",
                                inset: "10%",
                                border: "2px solid rgba(78,69,213,0.2)",
                                borderRadius: "50%",
                            }}
                        />

                        <Box
                            sx={{
                                position: "absolute",
                                inset: "20%",
                                border: "1px dashed rgba(78,69,213,0.5)",
                                borderRadius: "50%",
                            }}
                        />

                        <Box
                            sx={{
                                width: 114,
                                height: 114,
                                borderRadius: 2,
                                backgroundColor: "#100D3D",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative",
                                zIndex: 1,
                                gap: 0.5,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 2,
                                    backgroundColor: "#29236F",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    mb: 0.5,
                                }}
                            >
                                <VerifiedUserOutlinedIcon
                                    sx={{
                                        fontSize: 21,
                                        color: "#D5D2FF",
                                    }}
                                />
                            </Box>

                            <Typography
                                className="font-Primary"
                                sx={{
                                    fontSize: 10,
                                    fontWeight: 700,
                                    letterSpacing: 0.8,
                                }}
                            >
                                {t("sendCode.sidePanel.bit")}
                            </Typography>

                            <Typography
                                className="font-secondery"
                                sx={{
                                    fontSize: 11,
                                    color: "#8986B5",
                                    textAlign: "center",
                                    lineHeight: 1.25,
                                }}
                            >
                                {t("sendCode.sidePanel.hardware")}
                                <br />
                                {t("sendCode.sidePanel.encrypted")}
                            </Typography>
                        </Box>
                    </Box>

                    <Box
                        sx={{
                            mt: 3.5,
                            px: 1.8,
                            py: 0.8,
                            borderRadius: 5,
                            backgroundColor: "#100D3D",
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                        }}
                    >
                        <Box
                            sx={{
                                width: 7,
                                height: 7,
                                borderRadius: "50%",
                                backgroundColor: "#D5D2FF",
                            }}
                        />

                        <Typography
                            className="font-secondery"
                            sx={{
                                fontSize: 11,
                                color: "#FFFFFF",
                                fontWeight: 500,
                            }}
                        >
                            {t("sendCode.sidePanel.gateway")}
                        </Typography>
                    </Box>
                </Box>

                <Box
                    sx={{
                        width: "100%",
                        maxWidth: 370,
                        mx: "auto",
                        p: 2.2,
                        boxSizing: "border-box",
                        borderRadius: 1,
                        backgroundColor: "rgba(255,255,255,0.09)",
                        backdropFilter: "blur(10px)",
                    }}
                >
                    <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                    >
                        <LockOutlinedIcon
                            sx={{
                                fontSize: 15,
                                color: "#D5D2FF",
                            }}
                        />

                        <Typography
                            className="font-Primary"
                            sx={{
                                fontSize: 12,
                                fontWeight: 600,
                                color: "#FFFFFF",
                            }}
                        >
                            {t("sendCode.sidePanel.trustArchitecture")}
                        </Typography>
                    </Stack>

                    <Typography
                        className="font-secondery"
                        sx={{
                            mt: 0.8,
                            fontSize: {
                                xs: 11,
                                sm: 12,
                            },
                            lineHeight: 1.65,
                            color: "#8D8AB9",
                        }}
                    >
                       {t("sendCode.sidePanel.securityDescription")}
                    </Typography>
                </Box>
            </Box>
        </>

    );
}
