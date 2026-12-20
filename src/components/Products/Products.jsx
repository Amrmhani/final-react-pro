import React from "react";
import {
  Box,
  Typography,
  Container,
} from "@mui/material";
import { Link } from "react-router-dom";


import ProductCard from "./ProductCard";
import { useTranslation } from "react-i18next";


export default function Products({ products = [] }) {
const { t } = useTranslation();
  return (
    <Box sx={{ width: "100%",backgroundColor: "background.paper" }}>
      <Container maxWidth={false} sx={{ px: { xs: 4, md: 6, lg: 7 }, my: 10 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 2,
            mt: 5,
            mb: 4,
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ mb: 1 }}>
            <Typography className="font-secodery"
              sx={{
                fontSize: 11,
                fontWeight: 700,
                color: "primary.main",
                letterSpacing: 0.55,
                lineHeight: "14px",
                mt: 3,
                mb: 1,
              }}
            >
              {t("home.products.curatorsChoice")}
            </Typography>

            <Typography
              className="font-Primary"
              component="h2"
              sx={{
                fontSize: { xs: 28, md: 36 },
                fontWeight: 700,
                color: "text.primary",
                lineHeight: 1.2,
                mb: 1,
              }}
            >
              {t("home.products.featuredTitle")}
            </Typography>

            <Typography
              className="font-Primary"
              sx={{
                fontSize: 14,
                color: "text.primary",
              }}
            >
              {t("home.products.featuredDescription")}
            </Typography>
          </Box>

          <Link
            to="/shop"
            style={{
              textDecoration: "none",

            }}
          >
            <Typography
              sx={{
                color: "primary.main",
                fontSize: 13,
                fontWeight: 700,
                whiteSpace: "nowrap",
                "&:hover": {
                  opacity: 0.7,
                },
              }}
            >
             {t("home.products.viewAll")} →
            </Typography>
          </Link>
        </Box>


        <Box sx={{
          display: "grid", gap: 2,
          gridTemplateColumns: {
            xs: "repeat(2,1fr)",
            sm: "repeat(3,1fr)",
            md: "repeat(4,1fr)",


          }
        }}>
          {products.slice(0, 4).map((product) => (
            <ProductCard
              product={product}
              key={product.id}
            />
          ))}
        </Box>
      </Container>
    </Box>
  )
}