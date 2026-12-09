import { Box, Container } from '@mui/material'
import React from 'react'

export default function NewsletterSection() {
    return (
        <Box>
            <Container sx={{
                backgroundColor: "background.default",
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

            </Container>
        </Box>
    )
}
