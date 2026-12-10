import { Alert, Box, Button, Container, IconButton, TextField, Tooltip, Typography } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from "react-router";
import { sendCodeSchema } from '../../validations/authSchemas';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import CustomButton from '../../components/UI/Button/Button';
import axios from 'axios';
import SendCodeSidePanel from '../../components/SendCodeSidePanel/SendCodeSidePanel';
import { useTranslation } from 'react-i18next';
import { useLanguageStore } from '../../store/languageStore';

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeStore } from "../../store/themeStore";
import { useTheme } from "@mui/material";



export default function SendCode() {
    const theme = useTheme();
    const toggleMode = useThemeStore((state) => state.toggleMode);
    const mode = useThemeStore((state) => state.mode);

    const navigate = useNavigate();
    const [serverError, setServerError] = useState(null);
    const [succes, setsucces] = useState(false);
    const { t } = useTranslation();
    const language = useLanguageStore((state) => state.language);
    const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);


    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(sendCodeSchema), mode: "onBlur"
    })
    const onSubmit = async (data) => {
        console.log(data);
        setServerError(null);
        try {
            const response = await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/SendCode', data)
            setsucces(true);
            sessionStorage.setItem("resetEmail", data.email);
            navigate('/reset-password');
        } catch (err) {
            console.log(err.response);
            setServerError(t("sendCode.errors.sendingFailed"));
        }
    }

    return (
        <Box
            sx={{
                minHeight: "100vh",
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: { xs: 3, sm: 2 },
                boxSizing: "border-box",
                backgroundColor: "#F8F7FF",
            }}

        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: 1280,
                    minHeight: { xs: "auto", md: 727 },
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    borderRadius: { xs: 0, md: 1.5 },
                    overflow: "hidden",
                    boxShadow: {
                        xs: "none",
                        md: "0 8px 25px rgba(0,0,0,0.12)",
                    },
                    backgroundColor: "#FFFFFF",

                }}
            >
                <Box
                    sx={{
                        width: { xs: "100%", sm: "40%", lg: 493 },
                        flexShrink: 0,
                        minHeight: { xs: "auto", md: 535 },
                    }}
                >
                    <SendCodeSidePanel />
                </Box>
                <Box
                    sx={{
                        flex: 1,
                        minWidth: 0,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        px: { xs: 2, md: 4 },
                        py: 4,
                    }}
                >
                    <Container
                        maxWidth={false}
                        sx={{
                            width: "100%",
                            maxWidth: 448,
                            p: 0,
                            m: 0,
                        }}>
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "flex-end",
                                mb: { xs: 3, md: 3 },
                                width: "100%",
                            }}
                        >
                             <Tooltip title={mode === "light" ? "Dark mode" : "Light mode"}>
                                <IconButton
                                    onClick={toggleMode}
                                    color="inherit"
                                    size="small"
                                >
                                    {mode === "light" ? (
                                        <DarkModeIcon />
                                    ) : (
                                        <LightModeIcon />
                                    )}
                                </IconButton>
                            </Tooltip>
                            <Button
                                onClick={toggleLanguage}
                                sx={{
                                    color: "#131B2E",
                                    textTransform: "none",
                                    fontSize: 12,
                                    fontWeight: 700,
                                    border: "1px solid #E5E5EF",
                                    borderRadius: "20px",
                                    px: 2,
                                    py: 0.7,
                                    minWidth: "auto",
                                    backgroundColor: "#FFFFFF",
                                    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                        backgroundColor: "#F5F4FF",
                                        borderColor: "#4E45D5",
                                        color: "#4E45D5",
                                    },
                                }}
                            >
                                {language === "en" ? "العربية" : "English"}
                            </Button>
                        </Box>
                        <Box sx={{ mb: 5 }}>

                            <Box
                                onClick={() => navigate("/login")}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    mb: 3,
                                    cursor: "pointer",
                                    color: "#4E45D5",
                                    width: "fit-content",
                                    "&:hover": {
                                        color: "#1E1B4B",
                                    },
                                }}
                            >
                                <Typography sx={{ fontSize: 20 }}>
                                    ←
                                </Typography>

                                <Typography
                                    className="font-Primary"
                                    sx={{
                                        fontSize: 16,
                                        fontWeight: 500,
                                    }}
                                >
                                    {t("sendCode.backToLogin")}
                                </Typography>
                            </Box>

                            <Typography
                                className="font-Primary"
                                sx={{ fontSize: { xs: 28, md: 40 } }}
                            >
                                {t("sendCode.title")}
                            </Typography>

                            <Typography className="font-secondery">
                                {t("sendCode.description")}
                            </Typography>
                        </Box>
                        {serverError && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {t("sendCode.errors.sendingFailed")}
                            </Alert>
                        )}
                        <Box
                            component="form"
                            onSubmit={handleSubmit(onSubmit)}>
                            <TextField
                                label={t("sendCode.email")}
                                fullWidth
                                {...register("email")}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />
                            <CustomButton
                                type="submit"
                                fullWidth
                                sx={{
                                    height: 50,
                                    gap: 1,
                                    mt: 5,
                                }}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? t("sendCode.sending") : t("sendCode.submit")}
                            </CustomButton>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </Box>
    )
}
