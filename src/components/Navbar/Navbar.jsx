
import { useState } from "react";
import { styled, alpha } from "@mui/material/styles";
import {
  AppBar, Box, Toolbar, Typography, Button
  , IconButton, Tooltip, InputBase, Drawer
  , List, ListItem, ListItemButton,
  ListItemText, Divider,
  Badge,
} from "@mui/material";

import { Link } from "react-router-dom";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import PersonIcon from "@mui/icons-material/Person";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";

import SearchIcon from "../../assets/Icons/Search.png";
import Logo from "../../assets/Icons/IndigoStoreLogo.png";
import { useEffect } from "react";
import { useTheme, useMediaQuery } from "@mui/material";
import { useAuthstore } from "../../store/useAuthStore";
import { useThemeStore } from "../../store/themeStore";
import { useLanguageStore } from "../../store/languageStore";
import { useTranslation } from "react-i18next";
import useCart from "../../hooks/useCart";



const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.text.primary, 0.06),
  "&:hover": {
    backgroundColor: alpha(theme.palette.text.primary, 0.1),
  },
  width: "100%",
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 1.5),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1.2, 1, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    width: "100%",
  },
}));



export default function Navbar() {
  const { data } = useCart();

  const cartCount = data?.items?.reduce(
  (total, item) => total + item.count,
  0
) || 0;

  const [openMenu, setOpenMenu] = useState(false);
  const theme = useTheme();
  const isDesktop = useMediaQuery(
    theme.breakpoints.up("lg"),
    { noSsr: true }
  );
  const { t } = useTranslation();
  useEffect(() => {
    if (isDesktop && openMenu) {
      setOpenMenu(false);
    }
  }, [isDesktop, openMenu]);
  const token = useAuthstore((state) => state.token);
  const logout = useAuthstore((state) => state.logout);

  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);

  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

  const closeMenu = () => setOpenMenu(false);

  const handleLogout = () => {
    logout();
    closeMenu();
  };
  const navLinks = [
    { label: t("nav.home"), path: "/" },
    { label: t("nav.shop"), path: "/shop" },
    { label: t("nav.brands"), path: "/brands" },
    { label: t("nav.about"), path: "/about" },
    { label: t("nav.contact"), path: "/contact" },
  ];


  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          top:0,
          zIndex:(theme)=> theme.zIndex.appBar,
          backgroundColor: "background.default",
          color: "text.primary",
          boxShadow: "none",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: 68, md: 80 },
            px: { xs: 2, sm: 3, md: 4 },
            display: "flex",
            justifyContent: "space-between",
            gap: { xs: 1, md: 2 },
          }}
        >

          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
              flexShrink: 0,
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
                fontSize: { xs: 17, sm: 19, md: 22 },
                fontWeight: 700,
              }}
            >
              IndigoStore
            </Typography>
          </Box>

          <Box
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              justifyContent: "center",
              flexGrow: 1,
              gap: { lg: 0.5, xl: 1 },
            }}
          >
            {navLinks.map((item) => (
              <Button
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  color: "inherit",
                  whiteSpace: "nowrap",
                  fontSize: 14,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    color: "#8683BA",
                    backgroundColor: "action.hover",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}

            {token ? (
              <Button
                onClick={handleLogout}
                sx={{ color: "inherit" }}
              >
                {t("nav.logout")}
              </Button>
            ) : (
              <Button
                component={Link}
                to="/login"
                sx={{ color: "inherit" }}
              >
                {t("nav.login")}
              </Button>
            )}
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "block" },
              width: { md: 190, lg: 200, xl: 260 },
              flexShrink: 1,
            }}
          >
            <Search>
              <SearchIconWrapper>
                <Box
                  component="img"
                  src={SearchIcon}
                  alt="Search"
                  sx={{ width: 18, height: 18 }}
                />
              </SearchIconWrapper>

              <StyledInputBase
                placeholder={t("nav.search")}
                inputProps={{
                  "aria-label": "search",
                }}
              />
            </Search>
          </Box>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 0, sm: 0.5 },
              flexShrink: 0,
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
                color: "inherit",
                minWidth: 35,
                px: 1,
              }}
            >
              {language === "en" ? "AR" : "EN"}
            </Button>

            {token && (
              <>
                <Tooltip title={t("nav.wishlist")}>
                  <IconButton
                    component={Link}
                    to="/wishlist"
                    color="inherit"
                    size="small"
                    sx={{ display: { xs: "none", sm: "flex" } }}
                  >
                    <FavoriteBorderIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title={t("nav.account")}>
                  <IconButton
                    component={Link}
                    to="/profile"
                    color="inherit"
                    size="small"
                    sx={{ display: { xs: "none", sm: "flex" } }}
                  >
                    <PersonIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title={t("nav.cart")}>
                  <IconButton
                    component={Link}
                    to="/cart"
                    color="inherit"
                    size="small"
                    sx={{ display: "flex" }}
                  >
                    <Badge
                      badgeContent={cartCount}
                      color="error"
                      max={99}
                      overlap="circular"
                    >
                      <ShoppingBagIcon />
                    </Badge>
                  </IconButton>
                </Tooltip>
              </>
            )}

            <IconButton
              onClick={() => setOpenMenu(true)}
              color="inherit"
              sx={{
                display: { xs: "flex", lg: "none" },
                ml: { xs: 0, sm: 1 },
              }}
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>

        </Toolbar>
      </AppBar>

      <Drawer
        anchor={language === "ar" ? "right" : "left"}
        open={openMenu}
        onClose={closeMenu}
        PaperProps={{
          sx: {
            width: { xs: "85%", sm: 320 },
            maxWidth: 360,
            backgroundColor: "background.default",
            color: "text.primary",
          },
        }}
      >
        <Box sx={{ p: 2 }}>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              mb: 2,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Box
                component="img"
                src={Logo}
                alt="IndigoStore"
                sx={{ width: 35, height: 35 }}
              />

              <Typography fontWeight={700}>
                IndigoStore
              </Typography>
            </Box>

            <IconButton onClick={closeMenu} color="inherit">
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 2 }} />

          <Box sx={{ mb: 2 }}>
            <Search>
              <SearchIconWrapper>
                <Box
                  component="img"
                  src={SearchIcon}
                  alt="Search"
                  sx={{ width: 18, height: 18 }}
                />
              </SearchIconWrapper>

              <StyledInputBase
                placeholder={t("nav.search")}
                inputProps={{ "aria-label": "search" }}
              />
            </Search>
          </Box>

          <List>
            {navLinks.map((item) => (
              <ListItem key={item.label} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={closeMenu}
                  sx={{
                    borderRadius: 2,
                    "&:hover": {
                      backgroundColor: "action.hover",
                    },
                  }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ my: 2 }} />

          {token ? (
            <>
              <List>
                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    to="/wishlist"
                    onClick={closeMenu}
                  >
                    <FavoriteBorderIcon sx={{ mr: 2 }} />
                    <ListItemText primary={t("nav.wishlist")} />
                  </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    to="/profile"
                    onClick={closeMenu}
                  >
                    <PersonIcon sx={{ mr: 2 }} />
                    <ListItemText primary={t("nav.account")} />
                  </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    to="/cart"
                    onClick={closeMenu}
                  >
                    <ShoppingBagIcon sx={{ mr: 2 }} />
                    <ListItemText primary={t("nav.cart")} />
                  </ListItemButton>
                </ListItem>
              </List>

              <Button
                fullWidth
                variant="outlined"
                color="inherit"
                onClick={handleLogout}
                sx={{ mt: 1 }}
              >
                {t("nav.logout")}
              </Button>
            </>
          ) : (
            <Button
              fullWidth
              component={Link}
              to="/login"
              variant="contained"
              onClick={closeMenu}
              sx={{ mt: 1 }}
            >
              {t("nav.login")}
            </Button>
          )}
          <Button
            fullWidth
            onClick={toggleLanguage}
            sx={{ mt: 2 }}
          >
            {t("nav.switchLanguage")}
          </Button>

        </Box>
      </Drawer>
    </>
  );
}
