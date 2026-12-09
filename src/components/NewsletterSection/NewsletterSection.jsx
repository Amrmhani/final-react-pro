import { Box, Container, Typography } from '@mui/material'
import React from 'react'
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';

export default function NewsletterSection() {
    return (
        <Box>
            <Container sx={{
                backgroundColor: "#F2F3FF",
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
            }}>
                <Box sx={{
                    display: "flex", flexDirection: "column",
                    textAlign: "center", alignItems: "center"
                    , justifyContent: "center"
                }}>
                    <Box sx={{
                        backgroundColor: "#DAE2FD", width: 48, height: 48,
                        display: "flex", justifyContent: "center",
                        alignItems: "center", borderRadius: 2
                    }}>
                        <MarkEmailReadIcon />
                    </Box>
                    <Typography 
                    sx={{color:"text.primary" , fontWeight:{sm:300 , md:500 , lg:700} , lineHeight:10 , letterSpacing:"1px"}}>
                        Stay in the Atelier Circle
                    </Typography>
                      
                </Box>


            </Container>
        </Box>
    )
}
