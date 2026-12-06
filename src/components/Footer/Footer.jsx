import { Box } from '@mui/material';
import react from 'react';

export default function Footer(){
    const footerSections = [
        {
            title: "Shop",
            links: [
                "All Products",
                "Clothing",
                "Wishlist",
                "Cart",
            ],
        },
        {
            title: "Help",
            links: [
                "Help Center",
                "Order Tracking",
                "Shipping & Delivery",
                "Returns & Refunds",
                "Contact Support",
            ],
        },
        {
            title: "Company",
            links: [
                "About Us",
                "Careers",
                "Sustainability",
                "Press & Media",
            ],
        },
        {
            title: "Legal",
            links: [
                "Terms of Service",
                "Privacy Policy",
                "Cookie Preferences",
            ],
        },
    ];

    return(
        <Box>Footer</Box>
    )
}