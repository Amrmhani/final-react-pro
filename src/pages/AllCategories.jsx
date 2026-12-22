
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Typography,
} from "@mui/material";

import { useCategories } from "../hooks/useCategories";
import { useTranslation } from "react-i18next";
import Categoryitem from "../components/Categories/Categoryitem";

export default function AllCategories() {
  const { data: categories, isLoading, isError } = useCategories();
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 10,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Container sx={{ py: 8 }}>
        <Alert severity="error">
          {t("home.categories.error")}
        </Alert>
      </Container>
    );
  }

  return (
    <Container
      maxWidth={false}
      sx={{
        px: { xs: 2, sm: 3, md: 6, lg: 7 },
        py: { xs: 5, md: 8 },
      }}
    >
      <Box sx={{ mb: 5 }}>
        <Typography
          sx={{
            fontSize: 11,
            fontWeight: 700,
            color: "primary.main",
            letterSpacing: 0.55,
            mb: 1,
          }}
        >
          {t("home.categories.eyebrow")}
        </Typography>

        <Typography
          component="h1"
          className="font-Primary"
          sx={{
            fontSize: { xs: 28, md: 36 },
            fontWeight: 700,
            color: "text.primary",
            mb: 1,
          }}
        >
          {t("home.categories.title")}
        </Typography>

        <Typography
          sx={{
            fontSize: 14,
            color: "text.secondary",
          }}
        >
          {t("home.categories.description")}
        </Typography>
      </Box>

      {categories?.length > 0 ? (
        <Box
          sx={{
            display: "grid",
            gap: { xs: 2, md: 3 },
            gridTemplateColumns: {
              xs: "repeat(2, 1fr)",
              sm: "repeat(3, 1fr)",
              md: "repeat(4, 1fr)",
            },
          }}
        >
          {categories.map((category) => (
            <Categoryitem
              key={category.id}
              category={category}
            />
          ))}
        </Box>
      ) : (
        <Alert severity="info">
          No categories found.
        </Alert>
      )}
    </Container>
  );
}
