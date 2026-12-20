
import { Box, Container, TextField, Typography } from "@mui/material";
import React from "react";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CustomButton from "../../components/UI/Button/Button";
import { useTranslation } from "react-i18next";

export default function NewsletterSection() {
    const { t } = useTranslation();
    return (
        <Box sx={{ backgroundColor: "background.paper" }}>
            <Container
                maxWidth={false}
                sx={{
                    width: "100%",
                    minHeight: 396,
                    mx: "auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    py: { xs: 5, md: 6 },
                    px: 2,
                }}
            >
                <Box
                    sx={{
                        width: "100%",
                        maxWidth: 600,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: 0,
                    }}
                >
                    <Box
                        sx={{
                            backgroundColor: "#DAE2FD",
                            width: 48,
                            height: 48,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            borderRadius: 2,
                            mb: 2,
                        }}
                    >
                        <MarkEmailReadIcon sx={{ color: "#4E45D5" }} />
                    </Box>

                    <Typography
                        sx={{
                            color: "text.primary",
                            fontWeight: 700,
                            fontSize: { xs: 27, sm: 34, md: 40 },
                            lineHeight: 1.2,
                            letterSpacing: "-1.2px",
                            mb: 1,
                        }}
                    >
                        {t("home.newsletter.title")}
                    </Typography>

                    <Typography
                        className="font-secondary"
                        sx={{
                            color: "text.secondary",
                            fontSize: 14,
                            lineHeight: 1.6,
                            maxWidth: 500,
                            mb: 3.5,
                        }}
                    >
                        {t("home.newsletter.description")}
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            console.log("Subscribe");
                        }}
                        sx={{
                            display: "flex",
                            flexDirection: { xs: "column", sm: "row" },
                            alignItems: "center",
                            gap: 1,
                            width: "100%",
                            maxWidth: 432,
                            mb: 1.2,
                        }}
                    >
                        <TextField
                            placeholder={t("home.newsletter.emailPlaceholder")}
                            type="email"
                            required
                            fullWidth
                            sx={{
                                backgroundColor: "background.white",
                                borderRadius: 2,
                                "& .MuiOutlinedInput-root": {
                                    height: 48,
                                    borderRadius: 2,
                                    fontSize: 13,
                                    fontFamily: '"Inter", sans-serif',
                                    "& fieldset": {
                                        borderColor: "transparent",
                                    },
                                    "&:hover fieldset": {
                                        borderColor: "#D5D5E5",
                                    },
                                    "&.Mui-focused fieldset": {
                                        borderColor: "#4E45D5",
                                    },
                                },
                                "& input::placeholder": {
                                    color: "#777783",
                                    opacity: 1,
                                },
                            }}
                        />

                        <CustomButton
                            type="submit"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                width: { xs: "100%", sm: 132 },
                                minWidth: { sm: 132 },
                                height: 48,
                                px: 2,
                                borderRadius: 2,
                                whiteSpace: "nowrap",
                                flexShrink: 0,
                                color: "text.accent",
                                backgroundColor: "background.surface"
                            }}
                        >
                            {t("home.newsletter.subscribe")}
                        </CustomButton>
                    </Box>

                    <Typography
                        className="font-secondary"
                        sx={{
                            color: "text.secondary",
                            fontSize: 12,
                            lineHeight: 1.5,
                        }}
                    >
                        {t("home.newsletter.privacyNote")}
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
}
