import { Box, Container, Typography } from "@mui/material";
import React from 'react'
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import NorthEastIcon from "@mui/icons-material/NorthEast";
import SecondaryButton from "../../components/UI/Button/SecondaryButton";

export default function ManifestoSection() {
  return (
    <Box>
      <Container
        sx={{
          width: {
            xs: "calc(100% - 32px)",
            sm: "530px",
            md: "750px",
            lg: "1200px",
          },
          maxWidth: "none",
          mx: "auto",
          my: 10,
          height: { xs: "auto", lg: 400 },
          minHeight: { xs: 430, lg: 400 },
          py: { xs: 4, lg: 0 },
          borderRadius: 4,
          background: `
            radial-gradient(
                ellipse at 15% 10%,
                rgba(93, 83, 190, 0.35),
                transparent 45%
            ),
            radial-gradient(
                ellipse at 90% 85%,
                rgba(63, 56, 145, 0.28),
                transparent 40%
            ),
            #1E1B4B
        `,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", lg: "row" },
            justifyContent: "space-between",
            alignItems: "center",
            height: "100%",
            px: { xs: 2, md: 5, lg: 7 },
            gap: 3,
          }}
        >
          <Box sx={{
            width: "100%",
            maxWidth: 680,
            color: "#FFFFFF", display: "flex",
            flexDirection: "column",
            gap: 2,
            pt: 1,
            px: { xs: 2, md: 5, lg: 8 },
          }}>
            <Typography className="font-secondery" sx={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.1px" }}>
              PHILOSOPHY OF REDUCTION
            </Typography>
            <Typography className="font-Primary" sx={{
              fontSize: { xs: 30, sm: 36, md: 40 },
              fontWeight: 700,
              lineHeight: 1.15,
            }}>
              Form follows longevity, not
              seasonality.
            </Typography>
            <Typography className="font-secondery" sx={{
              fontSize: { xs: 14, md: 18 },
              lineHeight: 1.6,
              color: "#E0DFF5",
              maxWidth: 680,
            }}>
              Every piece in the IndigoStore catalogue is selected through an
              uncompromising lens of tactile integrity, fair manufacturing, and
              silent aesthetic harmony.
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "row", flexWrap: "wrap", gap: 4 }}>
              <Typography sx={{ display: "flex", flexDirection: "row", gap: 1, whiteSpace: "nowrap", }}>
                <SpaOutlinedIcon />
                Zero-waste packaging
              </Typography>
              <Typography sx={{ display: "flex", flexDirection: "row", gap: 1, whiteSpace: "nowrap", }}>
                <WorkspacePremiumIcon />
                Lifetime craftsmanship pledge
              </Typography>
            </Box>
          </Box>
          <SecondaryButton
            className="font-secondery"
            endIcon={<NorthEastIcon />}
            sx={{
              width: 195,
              height: 48,
              backgroundColor:"background.surface",
              color: "text.accent",
              borderRadius: 2,
              flexShrink: 0,
              fontWeight: 400,
              fontSize: 13,
              letterSpacing: "0.14px",
              whiteSpace: "nowrap",
              width: { xs: "100%", sm: 195 },
              maxWidth: 195,
            }}
          >
            Read The Manifesto
          </SecondaryButton>
        </Box>
      </Container>
    </Box>
  )
}
