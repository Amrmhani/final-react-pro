import React from 'react'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import useToggleWishlist from "../../../hooks/useToggleWishlist";
import { CircularProgress, IconButton } from '@mui/material';

export default function WishlistButton({ productId, isInWishlist = false }) {

    const { mutate: toggleWishlist, isPending } = useToggleWishlist();

    const handleToggle = () => {
        toggleWishlist(productId)
    }
    return (
        <IconButton
            onClick={handleToggle}
            disabled={isPending}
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
            {isPending ? (
                <CircularProgress size={20} />
            ) : isInWishlist ? (
                <FavoriteIcon />
            ) : (
                <FavoriteBorderIcon />
            )}
        </IconButton>
    )
}
