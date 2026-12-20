
import React from "react";
import {
  Box,
  Container,
  Typography,
  Link,
} from "@mui/material";

import CameraAltOutlinedIcon from "@mui/icons-material/CameraAltOutlined";
import ShareOutlinedIcon from "@mui/icons-material/ShareOutlined";
import PublicIcon from "@mui/icons-material/Public";

import { useTranslation } from "react-i18next";
import Logo from "../../assets/Icons/IndigoStoreLogo.png";

export default function Footer() {
  const { t } = useTranslation();

  const footerSections = [
    {
      title: t("footer.sections.shop.title"),
      links: [
        { label: t("footer.sections.shop.links.allProducts"), href: "/shop" },
        { label: t("footer.sections.shop.links.clothing"), href: "/shop" },
        { label: t("footer.sections.shop.links.wishlist"), href: "/wishlist" },
        { label: t("footer.sections.shop.links.cart"), href: "/cart" },
      ],
    },
    {
      title: t("footer.sections.help.title"),
      links: [
        { label: t("footer.sections.help.links.helpCenter"), href: "#" },
        { label: t("footer.sections.help.links.orderTracking"), href: "/orders" },
        { label: t("footer.sections.help.links.shipping"), href: "#" },
        { label: t("footer.sections.help.links.returns"), href: "#" },
        { label: t("footer.sections.help.links.contact"), href: "/contact" },
      ],
    },
    {
      title: t("footer.sections.company.title"),
      links: [
        { label: t("footer.sections.company.links.about"), href: "/about" },
        { label: t("footer.sections.company.links.careers"), href: "#" },
        { label: t("footer.sections.company.links.sustainability"), href: "#" },
        { label: t("footer.sections.company.links.press"), href: "#" },
      ],
    },
    {
      title: t("footer.sections.legal.title"),
      links: [
        { label: t("footer.sections.legal.links.terms"), href: "#" },
        { label: t("footer.sections.legal.links.privacy"), href: "#" },
        { label: t("footer.sections.legal.links.cookies"), href: "#" },
      ],
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "background.accent",
        width: "100%",
        py: { xs: 5, md: 8 },
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 4,
            flexWrap: "wrap",
            mb: 5,
          }}
        >
          {/* Logo and Description */}
          <Box
            sx={{
              flex: "1 1 280px",
              minWidth: 220,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 2,
              }}
            >
              <Box
                component="img"
                src={Logo}
                alt="IndigoStore Logo"
                sx={{
                  width: { xs: 34, md: 40 },
                  height: { xs: 34, md: 40 },
                  objectFit: "contain",
                }}
              />

              <Typography
                sx={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: "text.tertiary",
                }}
              >
                IndigoStore
              </Typography>
            </Box>

            <Typography
              sx={{
                fontSize: 14,
                color: "text.secondary",
                mb: 2.5,
              }}
            >
              {t("footer.description")}
            </Typography>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                color: "text.secondary",
              }}
            >
              <CameraAltOutlinedIcon
                sx={{ fontSize: 19, cursor: "pointer" }}
              />

              <ShareOutlinedIcon
                sx={{ fontSize: 19, cursor: "pointer" }}
              />

              <PublicIcon
                sx={{ fontSize: 19, cursor: "pointer" }}
              />
            </Box>
          </Box>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <Box
              key={section.title}
              sx={{
                flex: "1 1 130px",
                minWidth: 120,
              }}
            >
              <Typography
                sx={{
                  fontSize: 14,
                  fontWeight: 700,
                  color: "text.primary",
                  mb: 1.2,
                }}
              >
                {section.title}
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 0.8,
                }}
              >
                {section.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    underline="none"
                    sx={{
                      fontSize: 13,
                      color: "text.secondary",
                      width: "fit-content",
                      transition: "0.2s",
                      "&:hover": {
                        color: "#5145D5",
                      },
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Box>
            </Box>
          ))}
        </Box>

        {/* Bottom Footer */}
        <Box
          sx={{
            backgroundColor: "background.paper",
            borderRadius: 2,
            px: { xs: 2, md: 3 },
            py: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <Typography
            sx={{
              fontSize: 12,
              color: "text.secondary",
            }}
          >
            {t("footer.copyright")}
          </Typography>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Typography
              sx={{
                fontSize: 12,
                color: "text.secondary",
              }}
            >
              {t("footer.acceptedPayment")}
            </Typography>

            <Box
              sx={{
                backgroundColor: "background.accent",
                borderRadius: 1,
                px: 1.5,
                py: 0.5,
              }}
            >
              <Typography
                sx={{
                  fontSize: 19,
                  fontWeight: 900,
                  fontStyle: "italic",
                  color: "text.tertiary",
                }}
              >
                VISA
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
