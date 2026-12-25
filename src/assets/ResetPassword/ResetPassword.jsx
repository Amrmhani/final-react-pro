import { Box, Container, TextField, Typography, Button, Alert, Tooltip, IconButton } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { resetPasswordSchema } from '../../validations/authSchemas';
import axios from "axios";
import CustomButton from '../../components/UI/Button/Button';
import ResetPasswordSidePanel from "../../components/ResetPasswordSidePanel/ResetPasswordSidePanel";
import { useTranslation } from "react-i18next";
import { useLanguageStore } from "../../store/languageStore";

import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useThemeStore } from "../../store/themeStore";
import { useTheme } from "@mui/material";
import { toast } from "react-toastify";

export default function ResetPassword() {
  const theme = useTheme();
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);

  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(resetPasswordSchema), mode: "onBlur"
  })


  const onSubmit = async (data) => {
    setServerError(null);

    try {
      const email = sessionStorage.getItem("resetEmail");

      if (!email) {
        navigate("/send-code");
        return;
      }

      await axios.patch(
        "https://knowledgeshop.runasp.net/api/auth/Account/ResetPassword",
        {
          email: email,
          code: data.code,
          newPassword: data.newPassword
        }
      );

      sessionStorage.removeItem("resetEmail");
      toast.success(t("resetPassword.success.passwordReset"));
      navigate("/login");

    } catch (err) {
      setServerError(
        err.response?.data?.message ||
        t("resetPassword.errors.resetFailed")
      );
    }
  };

  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState("");
  const [resendError, setResendError] = useState("");

  const handleResendCode = async () => {
    setResendLoading(true);
    setResendMessage("");
    setResendError("");

    try {
      const email = sessionStorage.getItem("resetEmail");

      if (!email) {
        navigate("/send-code");
        return;
      }

      await axios.post(
        "https://knowledgeshop.runasp.net/api/auth/Account/SendCode",
        { email }
      );

      setResendMessage(t("resetPassword.success.codeSent"));

    } catch (err) {
      setResendError(
        err.response?.data?.message ||
        t("resetPassword.errors.resendFailed")
      );
    } finally {
      setResendLoading(false);
    }
  };
  const { t } = useTranslation();
  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: { xs: "column", md: "row" },
        boxSizing: "border-box",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 1200,
          minWidth: 0,
          minHeight: { xs: "100vh", md: 727 },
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
            width: { xs: "100%", md: "50%" },
            minWidth: 0,
            display: "flex",
            flexShrink: 0,
          }}
        >
          <ResetPasswordSidePanel />
        </Box>
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            width: "100%",
            boxSizing: "border-box",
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
            <Box>
              <Typography className="font-Primary"
                sx={{ fontSize: { xs: 20, sm: 30, md: 40 }, mb: 1 }}>
                {t("resetPassword.title")}
              </Typography>
              <Typography className="font-secondery" sx={{ mb: 4 }}>
                {t("resetPassword.description")}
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
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1,
                  mb: 2,
                }}
              >
                <TextField
                  label={t("resetPassword.code")}
                  type="text"
                  fullWidth
                  slotProps={{
                    htmlInput: {
                      maxLength: 4,
                      inputMode: "numeric",
                    },
                  }}
                  {...register("code")}
                  error={!!errors.code}
                  helperText={errors.code?.message}
                />

                <Button
                  type="button"
                  onClick={handleResendCode}
                  disabled={resendLoading}
                  sx={{
                    whiteSpace: "nowrap",
                    height: 56,
                    textTransform: "none",
                    color: "text.links"
                  }}
                >
                  {resendLoading
                    ? t("resetPassword.sending")
                    : t("resetPassword.resendCode")}
                </Button>
              </Box>

              {resendMessage && (
                <Alert severity="success" sx={{ mb: 2 }}>
                  {resendMessage}
                </Alert>
              )}

              {resendError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {resendError}
                </Alert>
              )}

              <TextField
                label={t("resetPassword.newPassword")}
                type="password"
                fullWidth
                sx={{ mb: 2 }}
                {...register("newPassword")}
                error={!!errors.newPassword}
                helperText={errors.newPassword?.message}
              />

              <TextField
                label={t("resetPassword.confirmPassword")}
                type="password"
                fullWidth
                {...register("confirmPassword")}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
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
                {isSubmitting ? t("resetPassword.resetting") : t("resetPassword.submit")}
              </CustomButton>
            </Box>

          </Container>
        </Box>
      </Box>
    </Box>
  );
}