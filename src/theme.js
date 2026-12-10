import { createTheme } from "@mui/material";


const lightPalette = {
        mode:'light',
        primary:{
          main:'#4E45D5'
        },
        secondary:{
         main:'#1E1B4B'
        },
        background:{
            default:'#FFFFFF',
            paper:'#F2F3FF',
            surface:"#4E45D5",
            accent:"#F2F3FF",
            secondary:"#F2F3FF",
            finaly:"#EAEDFF",
            white:"#FFFFFF",
            authentication:"#FFFFFF"
        },
        text:{
            primary:'#070235',
            secondary:'#47464F',
            tertiary:"#070235",
            accent:"#FFFFFF",
            links:"#4E45D5",
            main:"#131E8C"
        }
     }
     const darkPallete = {
        mode:'dark',
        primary:{
            main:'#8B83FF'
        },
        secondary:{
            main:'#A5A0D6'
        },
        background:{
            default:'#11131D',
            paper:"#191B26",
            surface:"#BDC2FF",
            accent:"#0B0E18",
            secondary:"#1E2547",
            white:"#0B0E18",
            authentication:"#0F1326"
        },
        text:{
            primary:'#FFFFFF',
            secondary:"#FFFFFF",
            tertiary:"#C0C1FF",
            accent:"#131E8C",
            links:"#C0C1FF",
            main:"#FFFFFF"
        }
     }

     export const getTheme = (mode) => {
        return createTheme({
            palette:mode == 'light' ?  lightPalette : darkPallete,
            typography:{
                button:{
                    textTransform:"capitalize"
                }
            }
        })
         

    }

