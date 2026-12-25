
import { Box, Container, TextField, Typography, Button, Alert, Tooltip, IconButton } from "@mui/material";
import { FormControlLabel, Checkbox, Link as MuiLink } from "@mui/material";
import Icon from "./Icon.png";
import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router";
import { useForm } from "react-hook-form";

import { yupResolver } from "@hookform/resolvers/yup"
import { registerSchema } from "../../validations/authSchemas";
import axios from "axios";
import CustomButton from "../../components/UI/Button/Button";
import RegisterSidePanel from "../../components/RegisterSidePanel/RegisterSidePanel";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "../../store/languageStore";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeStore } from "../../store/themeStore";
import { useTheme } from "@mui/material";
import { toast } from "react-toastify";

export default function Register() {
    const theme = useTheme();
    const toggleMode = useThemeStore((state) => state.toggleMode);
    const mode = useThemeStore((state) => state.mode);


    const navigate = useNavigate();
    const [serverError, setServerError] = useState(null);
    const { t } = useTranslation();
    const language = useLanguageStore((state) => state.language);
    const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
        resolver: yupResolver(registerSchema), mode: "onBlur"
    })
    const onSubmit = async (data) => {
        try {
            const response = await axios.post('https://knowledgeshop.runasp.net/api/auth/Account/Register', data)
            toast.success(t("register.success"));
            navigate('/login');
        } catch (err) {
            setServerError(
                err.response?.data?.message ||
                t("register.errors.registrationFailed")
            );
        }
    }

    return (

        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: { xs: 0, sm: 2 },
                boxSizing: "border-box",
            }}
        >
            <Box
                sx={{
                    width: "100%",
                    maxWidth: 1280,
                    minHeight: { xs: "auto", md: 727 },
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
                        display: "block",
                        width: { xs: "100%", md: "55%" },
                        minWidth: 0,
                    }}
                >
                    <RegisterSidePanel />
                </Box>

                <Box sx={{
                    width: { xs: "100%", md: "45%" },
                    minWidth: 0,
                    display: "flex",
                    justifyContent: "center",
                }}>
                    <Container
                        maxWidth={false}
                        sx={{
                            width: "100%",
                            maxWidth: { xs: 480, md: 448 },
                            boxSizing: "border-box",
                            mx: "auto",
                            mt: { xs: 4, sm: 5, md: 10 },
                            mb: { xs: 4, md: 0 },
                            px: { xs: 2, sm: 3, md: 0 },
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
                                {language === "en" ? "AR" : "EN"}
                            </Button>
                        </Box>
                        <Box>
                            <Typography className="font-Primary"
                                sx={{
                                    fontSize: {
                                        xs: 20,
                                        sm: 30,
                                        md: 40,
                                    },
                                    fontWeight: 700,
                                    lineHeight: 1.2,
                                    letterSpacing: {
                                        xs: "-0.5px",
                                        md: "-1px",
                                    },
                                }}>
                                {t("register.title")}
                            </Typography>
                        </Box>

                        {serverError ? <Alert severity="error">{serverError}</Alert> : null}

                        <Box component={'form'} onSubmit={handleSubmit(onSubmit)}>
                            <TextField
                                label={t("register.fullName")}
                                fullWidth
                                margin="dense"
                                {...register('fullName')}
                                error={errors.fullName}
                                helperText={errors.fullName?.message}
                            />

                            <TextField
                                label={t("register.userName")}
                                fullWidth
                                margin="dense"
                                {...register('userName')}
                                error={errors.userName}
                                helperText={errors.userName?.message}
                            />
                            <TextField
                                label={t("register.email")}
                                fullWidth
                                margin="dense"
                                {...register('email')}
                                error={errors.email}
                                helperText={errors.email?.message}
                            />

                            <TextField
                                label={t("register.phoneNumber")}
                                fullWidth
                                margin="dense"
                                {...register('phoneNumber')}
                                error={errors.phoneNumber}
                                helperText={errors.phoneNumber?.message}
                            />

                            <TextField
                                label={t("register.password")}
                                type="password"
                                fullWidth
                                margin="dense"
                                {...register("password")}
                                error={errors.password}
                                helperText={errors.password?.message}
                            />

                            <TextField
                                label={t("register.confirmPassword")}
                                type="password"
                                fullWidth
                                margin="dense"
                                {...register("confirmPassword")}
                                error={errors.confirmPassword}
                                helperText={errors.confirmPassword?.message}
                            />

                            <FormControlLabel
                                sx={{
                                    alignItems: "flex-start",
                                    width: "100%",
                                    mx: 0,
                                    my: { xs: 1, sm: 1.5 },
                                    "& .MuiFormControlLabel-label": {
                                        fontSize: { xs: 12, sm: 13, md: 14 },
                                        lineHeight: 1.6,
                                        letterSpacing: "0px",
                                    },
                                    "& .MuiCheckbox-root": {
                                        p: 0.5,
                                        mr: 0.5,
                                    },
                                }}

                                control={<Checkbox />}
                                label={
                                    <>
                                        {t("register.agreeTo")}{" "}
                                        <MuiLink href="/terms" underline="hover">
                                            {t("register.terms")}
                                        </MuiLink>
                                        {" "}{t("register.and")}{" "}
                                        <MuiLink href="/privacy" underline="hover">
                                            {t("register.privacy")}
                                        </MuiLink>
                                    </>
                                }
                            />

                            <CustomButton
                                type="submit"
                                fullWidth
                                sx={{
                                    height: { xs: 46, sm: 48, md: 50 },
                                    gap: 1,
                                    mt: { xs: 2, sm: 3, md: 3 },
                                    fontSize: { xs: 13, sm: 14, md: 15 },
                                }}
                                endIcon={
                                    <img src={Icon} alt="Icon" width="12" height="12" />
                                }
                                disabled={isSubmitting}
                            >
                                {isSubmitting
                                    ? t("register.loading")
                                    : t("register.submit")}
                            </CustomButton>

                            <Typography variant="register-1" sx={{
                                mt: { xs: 2.5, sm: 3, md: 4 },
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 0.5,
                                fontSize: { xs: 12, sm: 13, md: 14 },
                                lineHeight: 1.6,
                            }}>{t("register.haveAccount")}{" "}
                                <RouterLink to="/login" >
                                    <Typography sx={{ color: "text.links" }}>
                                        {t("register.signIn")}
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
