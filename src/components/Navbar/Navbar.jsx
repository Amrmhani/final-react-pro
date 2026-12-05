import { styled, alpha } from '@mui/material/styles';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import react, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, IconButton, Tooltip } from '@mui/material';
import SearchIcon from "../../assets/icons/search.png";
import InputBase from '@mui/material/InputBase';
import { useAuthstore } from '../../store/useAuthStore';
import { useThemeStore } from '../../store/themeStore';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { useLanguageStore } from '../../store/languageStore';
import PersonIcon from '@mui/icons-material/Person';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';

export default function Navbar() {
  const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
      backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      marginLeft: theme.spacing(1),
      width: 'auto',
    },
  }));

  const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }));
  const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      [theme.breakpoints.up('sm')]: {
        width: '12ch',
        '&:focus': {
          width: '20ch',
        },
      },
    },
  }));

  const token = useAuthstore((state) => state.token);
  const logout = useAuthstore((state) => state.logout);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);

  const language = useLanguageStore((state) => state.language);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant='h6' component={Link} to='/' sx={{ textDecoration: 'none' }}>
          IndigoStore
        </Typography>
        <Box sx={{ flexGrow: 1 }}>
          <Button component={Link} to='/'
            sx={{
              color: "inherit", transition: "all 0.3s ease",
              "&:hover": {
                color: "primary.main",
                backgroundColor: "rgba(78, 69, 213, 0.08)",
              }
            }}
          >Home</Button>
          <Button sx={{ color: "inherit" }} component={Link} to='/'>Shop</Button>
          <Button sx={{ color: "inherit" }} component={Link} to='/'>Collections</Button>
          <Button sx={{ color: "inherit" }} component={Link} to='/'>About</Button>
          <Button sx={{ color: "inherit" }} component={Link} to='/'>Contact</Button>
          {token ? <>
            <Button sx={{ color: "inherit" }} onClick={logout}>Logout</Button>
          </> : <>
            <Button sx={{ color: "inherit" }} component={Link} to='login'>Login</Button>
          </>
          }
        </Box>
        <Search>
          <SearchIconWrapper>
            <img src={SearchIcon} alt="search" width={20} height={20} />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search…"
            inputProps={{ 'aria-label': 'search' }}
          />
        </Search>

        <Tooltip title={mode == "light" ? "Dark mode" : "light mode"}>
          <IconButton
            onClick={toggleMode}
            color="inherit"
            sx={{ ml: 2 }}
          >
            {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>
        </Tooltip>
        <Button onClick={toggleLanguage} sx={{ color: "inherit" }}>
          {language == "en" ? "AR" : "EN"}
        </Button>
        {token && (
          <>
            <Tooltip title="Wishlist">
              <IconButton color="inherit">
                <FavoriteBorderIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Account">
              <IconButton
                color="inherit"
                component={Link}
                to="/profile"
              >
                <PersonIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Cart">
              <IconButton
                color="inherit"
                component={Link}
                to="/cart"
              >
                <ShoppingBagIcon />
              </IconButton>
            </Tooltip>
          </>
        )}
      </Toolbar>
    </AppBar>
  )
}