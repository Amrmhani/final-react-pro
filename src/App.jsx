import React, { use, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import router from './router';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import CssBaseline  from '@mui/material/CssBaseline';
import { getTheme } from './theme';
import { useThemeStore } from './store/themeStore';
import { ThemeProvider } from '@mui/material/styles';
import { useLanguageStore } from './store/languageStore';
import i18n from './i18';

const queryClient = new QueryClient();

export default function App() {
const mode = useThemeStore((state)=>state.mode);
const theme = getTheme(mode);

const language = useLanguageStore((state)=>state.language);


useEffect(()=>{
i18n.changeLanguage(language);
document.documentElement.dir = language == "ar" ?"rtl":"ltr";
document.documentElement.lang=language;
},[language])


  return (
    <>
      <ThemeProvider theme = {theme}>
        <QueryClientProvider client={queryClient}>
          <CssBaseline />
          <RouterProvider router={router} />
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ThemeProvider>

    </>
  )
}
