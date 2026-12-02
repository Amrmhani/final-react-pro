
import {
  Box,
  Stack,
  Typography,
  Paper,
  Chip,
} from "@mui/material";

import ShieldIcon from "../../assets/Icons/shield-icon.png";
import LightningIcon from "../../assets/Icons/lightning-icon.png";
import Logo from "../../assets/Icons/Logo.png";
import MemberIcon from "../../assets/Icons/Member-icon.png";
import registerpicture from "../../assets/Pictures/register.png";

const RegisterSidePanel = () => {
  return (
    <Box
      sx={{
        width: "100%",
        minHeight: { xs: "auto", sm: 420, md: 710 },
        height: "100%",
        boxSizing: "border-box",
        p: { xs: 2.5, sm: 3, md: 6 },
        display: "flex",
        flexDirection: "column",
        justifyContent: { xs: "flex-start", md: "space-between" },
        gap: { xs: 4, sm: 5, md: 0 },
        color: "#FFFFFF",
        borderRadius: { xs: 0, md: 2 },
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
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          gap: { xs: 1, sm: 2, md: 3 },
          flexWrap: "wrap",
        }}
      >
        <Stack direction="row" alignItems="center" spacing={1.2}>
          <Box
            sx={{
              width: 30,
              height: 30,
              bgcolor: "#5146DF",
              borderRadius: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: "bold",
            }}
          >
            <Box
              component="img"
              src={Logo}
              alt="Logo"
              sx={{
                height: 30,
                width: 30,
                position: "relative",
                top: 2,
              }}
            />
          </Box>

          <Box>
            <Typography
              className="font-Primary"
              sx={{
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              IndigoStore
            </Typography>

            <Typography
              className="font-secondery"
              sx={{
                fontSize: 9,
                letterSpacing: 0.8,
                color: "#C4C1FB",
              }}
            >
              CURATED RESERVE
            </Typography>
          </Box>
        </Stack>

        <Chip
          size="small"
          icon={
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: "#34D399",
                ml: 1,
              }}
            />
          }
          label="TLS 1.3 256-bit Secure"
          sx={{
            width: 175,
            height: 24,
            color: "#C4C1FB",
            fontSize: 9,
            "& .MuiChip-icon": {
              mr: 0.5,
            },
          }}
        />
      </Stack>

      <Box
        sx={{
          maxWidth: 430,
          width: "100%",
          mx: "auto",
        }}
      >
        <Chip
          icon={
            <Box
              component="img"
              src={MemberIcon}
              alt="Member"
              sx={{
                width: 12,
                height: 12,
                objectFit: "contain",
              }}
            />
          }
          label="MEMBER ONBOARDING"
          size="small"
          sx={{
            color: "#E1DFFF",
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: 0.7,
            height: 23,
            mb: 2.5,
            "& .MuiChip-icon": {
              ml: 1,
              mr: 0.5,
            },
          }}
        />

        <Typography
          className="font-Primary"
          component="h1"
          sx={{
            fontSize: {
              xs: 28,
              sm: 36,
              md: 44,
            },
            lineHeight: 1.12,
            letterSpacing: {
              xs: "-0.5px",
              sm: "-1px",
              md: "-1.8px",
            },
            fontWeight: 750,
          }}
        >
          Everything you need,

          <Box
            className="font-Primary"
            component="span"
            sx={{
              display: "block",
              color: "#AAA5F5",
            }}
          >
            in one place.
          </Box>
        </Typography>

        <Typography
          sx={{
            mt: { xs: 1.5, sm: 2, md: 2 },
            width: "100%",
            maxWidth: {
              xs: "100%",
              sm: 390,
              md: 390,
            },
            color: "#BDBCE0",
            fontSize: {
              xs: 12,
              sm: 14,
              md: 14,
            },
            lineHeight: {
              xs: 1.5,
              sm: 1.6,
              md: 1.65,
            },
          }}
        >
          Join IndigoStore today. Secure authentication keeps
          your orders, curations, and payment methods protected
          with end-to-end encryption.
        </Typography>

        <Paper
          elevation={0}
          sx={{
            mt: { xs: 2, sm: 2.5, md: 3 },
            p: { xs: 1.2, sm: 1.5, md: 1.8 },
            width: "100%",
            maxWidth: 370,
            boxSizing: "border-box",
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.2, md: 1.5 },
            bgcolor: "rgba(255,255,255,0.07)",
            borderRadius: 2,
            color: "#FFFFFF",
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              flexShrink: 0,
              borderRadius: 1,
              overflow: "hidden",
            }}
          >
            <Box
              component="img"
              src={registerpicture}
              alt="Autonomous Sync"
              sx={{
                width: "100%",
                height: {
                  xs: 120,
                  sm: 140,
                  md: 150,
                },
                objectFit: "contain",
                flexShrink: 0,
              }}
            />
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Stack
              direction="row"
              spacing={1}
              flexWrap="wrap"
            >
              <Typography
                className="font-secondery"
                sx={{
                  fontSize: { xs: 8, sm: 9, md: 10 },
                  fontWeight: 700,
                  color: "#C6C4E5",
                  letterSpacing: 0.66,
                }}
              >
                AUTONOMOUS SYNC
              </Typography>

              <Typography
                className="font-secondery"
                sx={{
                  fontSize: { xs: 8, sm: 9, md: 10 },
                  fontWeight: 700,
                  color: "#34D399",
                }}
              >
                Encrypted
              </Typography>
            </Stack>

            <Typography
              className="font-Primary"
              sx={{
                ontSize: { xs: 10, sm: 11, md: 11 },
                fontWeight: 600,
                mt: 0.5,
              }}
            >
              Vault Architecture & Curation Engine
            </Typography>

            <Typography
              className="font-secondery"
              sx={{
                fontSize: { xs: 9, sm: 10, md: 10 },
                color: "#B8B7D8",
                mt: 0.5,
              }}
            >
              Zero-trust credential shielding
            </Typography>
          </Box>
        </Paper>
      </Box>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="flex-start"
        alignItems={{ xs: "flex-start", sm: "center" }}
        sx={{
          gap: { xs: 1.5, sm: 2, md: 3 },
          flexWrap: "wrap",
          mt: { xs: 2, sm: 3, md: 0 },
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          sx={{ gap: 1 }}
        >
          <Box
            component="img"
            src={ShieldIcon}
            alt="Shield"
            sx={{
              width: 12,
              height: 12,
              objectFit: "contain",
              flexShrink: 0,
              display: "block",
              position: "relative",
            }}
          />

          <Typography
            sx={{
              fontSize: { xs: 9, sm: 10, md: 10 },
              lineHeight: 1,
              color: "#C4C1FB",
            }}
          >
            Zero-Knowledge Storage
          </Typography>
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          sx={{ gap: 1 }}
        >
          <Box
            component="img"
            src={LightningIcon}
            alt="Lightning"
            sx={{
              width: 12,
              height: 12,
              objectFit: "contain",
              flexShrink: 0,
              display: "block",
              position: "relative",
            }}
          />

          <Typography
            sx={{
              fontSize: 10,
              lineHeight: 1,
              color: "#C4C1FB",
            }}
          >
            Sub-second Checkout
          </Typography>
        </Stack>

        <Typography
          sx={{
            fontSize: 10,
            lineHeight: 1,
            color: "#C4C1FB",
            whiteSpace: "nowrap",
          }}
        >
          © 2025 IndigoStore Inc.
        </Typography>
      </Stack>
    </Box>
  );
};

export default RegisterSidePanel;
