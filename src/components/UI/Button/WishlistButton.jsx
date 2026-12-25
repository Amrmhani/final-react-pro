import React from 'react'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import useToggleWishlist from "../../../hooks/useToggleWishlist";
import { IconButton } from '@mui/material';
import { toast } from 'react-toastify';
import { useAuthstore } from '../../../store/useAuthStore';

export default function WishlistButton({ productId, isInWishlist = false }) {
    const token = useAuthstore((state) => state.token);
    const { mutate: toggleWishlist, isPending } = useToggleWishlist();

    const handleToggle = () => {
        if (!token) {
            toast.info("Please login to add products to your wishlist.");
            return;
        }

        toggleWishlist(productId);
    };
    return (
        <IconButton
            onClick={handleToggle}
            aria-label={
                isInWishlist
                    ? "Remove from wishlist"
                    : "Add to wishlist"
            }
            sx={{
                color: isInWishlist ? "error.main" : "text.secondary",
                "&:hover": {
                    color: "error.main",
                    backgroundColor: "action.hover",
                },
            }}
        >
            {isInWishlist ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
    )
}
