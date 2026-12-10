
import { Box, Container, TextField, Typography, Button, Alert, Tooltip, IconButton } from "@mui/material";
import Icon from "./Icon.png";
import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup"
import { loginSchema } from "../../validations/authSchemas";
import axios from "axios";
import CustomButton from "../../components/UI/Button/Button";
import LoginSidePanel from "../../components/LoginSidePanel/LoginSidePanel";
import { useAuthstore } from "../../store/useAuthStore";
import { useLanguageStore } from "../../store/languageStore";
import { useTranslation } from "react-i18next";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeStore } from "../../store/themeStore";
import { useTheme } from "@mui/material";

export default function Register() {
    const theme = useTheme();
    const toggleMode = useThemeStore((state) => state.toggleMode);
    const mode = useThemeStore((state) => state.mode);


    const navigate = useNavigate();
    const login = useAuthstore((state) => state.login);
    const [serverError, setServerError] = useState(null);
    const [succes, setsucces] = useState(false);


    const language = useLanguageStore((state) => state.language);
    const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

    const { t } = useTranslation();

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(loginSchema), mode: "onBlur"
    })
    const onSubmit = async (data) => {
        console.log(data);
        try {
            const response = await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Login', data)
            setsucces(true);
            login(response.data.accessToken)
            navigate('/');
        } catch (err) {
            console.log(err.response);
            setServerError("Registeration Failed");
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
                boxSizing: "border-box",
                backgroundColor: "#FAF8FF",
                p: { xs: 0, md: 2 }
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: 1200,
                    minHeight: { xs: "100vh", md: 535 },
                    height: { xs: "auto", md: 727 },
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    borderRadius: { xs: 0, md: 1.5 },
                    overflow: "hidden",
                    boxShadow: { xs: "none", md: "0 8px 25px rgba(0,0,0,0.12)" },
                    backgroundColor: "background.secondary",

                }}
            >
                <Box
                    sx={{
                        width: { xs: "100%", md: "55%" },
                        minHeight: { xs: "auto", md: 535 },
                        display: "block",
                    }}
                >
                    <LoginSidePanel />
                </Box>

                <Box
                    sx={{
                        width: { xs: "100%", md: "45%" },
                        flex: { xs: "none", md: 1 },
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        px: { xs: 2.5, sm: 3, md: 4 },
                        py: { xs: 4, md: 3 },
                        boxSizing: "border-box",
                    }}
                >
                    <Container
                        maxWidth={false}
                        sx={{
                            width: "100%",
                            maxWidth: 540,
                            p: 0,
                            m: 0,
                        }}
                    >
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
                                {language === "en" ? "AR" : "EN"}
                            </Button>
                        </Box>
                        <Box sx={{ mb: 5 }}>
                            <Typography
                                className="font-Primary"
                                sx={{
                                    fontSize: { xs: 20, sm: 30, md: 40 },
                                    lineHeight: 1.2,
                                    color: "text.main"
                                }}
                            >
                                {t("login.welcomeBack")}
                            </Typography>

                            <Typography className="font-secondery" sx={{ fontSize: { xs: 12, sm: 14, md: 16 }, mt: 0.5, }}>
                                {t("login.subtitle")}
                            </Typography>
                        </Box>

                        {serverError && (
                            <Alert severity="error" sx={{ mb: 2 }}>
                                {serverError}
                            </Alert>
                        )}

                        <Box
                            component="form"
                            onSubmit={handleSubmit(onSubmit)}
                        >
                            <TextField
                                label={t("login.emailAddress")}
                                fullWidth
                                {...register("email")}
                                error={!!errors.email}
                                helperText={errors.email?.message}
                            />

                            <Box
                                sx={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    mt: { xs: 2, sm: 3, md: 7 },
                                    mb: 1,
                                }}
                            >
                                <RouterLink
                                    to="/send-code"
                                    style={{
                                        textDecoration: "none",
                                    }}
                                >
                                    <Typography sx={{color:"text.links"}}>
                                        {t("login.forgotPassword")}
                                    </Typography>

                                </RouterLink>
                            </Box>

                            <TextField
                                label={t("login.password")}
                                type="password"
                                fullWidth
                                {...register("password")}
                                error={!!errors.password}
                                helperText={errors.password?.message}
                            />

                            <CustomButton
                                type="submit"
                                fullWidth
                                sx={{
                                    height: 50,
                                    gap: 1,
                                    mt: 5,
                                }}
                                endIcon={
                                    <img
                                        src={Icon}
                                        alt="Icon"
                                        width="12"
                                        height="12"
                                    />
                                }
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? t("login.loading") : t("login.loginButton")}
                            </CustomButton>

                            <Typography
                                variant="Login-1"
                                sx={{
                                    mt: { xs: 3, sm: 4, md: 5 },
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 0.5,
                                }}
                            >
                                {t("login.noAccount")}{" "}
                                <RouterLink to="/register" >
                                    <Typography sx={{ color: "text.links" }}>
                                        {t("login.createAccount")}
                                    </Typography>
                                </RouterLink>
                            </Typography>
                        </Box>
                    </Container>
                </Box>
            </Box>
        </Box>
    );

}
