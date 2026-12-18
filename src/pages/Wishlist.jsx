import { Box, Container, IconButton, Tooltip, Typography } from '@mui/material'
import React from 'react'
import useWishlist from '../hooks/useWishlist';
import useRemoveWishlist from '../hooks/useRemoveWishlist';
import useClearWishlist from '../hooks/useClearWishlist';
import WishlistItem from '../components/Wishlist/WishlistItem';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import useAddToCart from '../hooks/UseAddToCart';

export default function Wishlist() {
    const { data, isLoading, isError } = useWishlist();

    const { mutate: removeWishlist, isPending: isRemoving } = useRemoveWishlist();

    const { mutate: clearWishlist, isPending: isClearing } = useClearWishlist();

    const { mutateAsync: addToCart, isPending: isAddingAll } = useAddToCart();

    const handleMoveAllToCart = async () => {
        for (const item of data?.items || []) {
            await addToCart(item.productId);
        }
    };

    const handeleRemove = (productId) => {
        removeWishlist(productId);
    }
    return (
        <Box sx={{ width: "100%" }}>
            <Container maxWidth="xl" sx={{ py: 5 }}>
                <Box>
                    <Box sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 4,
                    }}>
                        <Box>
                            <Typography component="h1"
                                className="font-Primary"
                                sx={{
                                    fontSize: { xs: 28, md: 34 },
                                    fontWeight: 700,
                                    color: "text.primary",
                                }}>
                                My Wishlist
                            </Typography>
                            <Typography className="font-secondery"
                                sx={{
                                    fontSize: 14,
                                    color: "text.primary",
                                }}>
                                Curated wardrobe essentials and tactile objects saved for your personal
                                archives.
                            </Typography>
                        </Box>
                        {data?.count > 0 && (
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <Tooltip title="Move all products to cart">
                                    <IconButton
                                        onClick={handleMoveAllToCart}
                                        disabled={isAddingAll}
                                        sx={{
                                            color: "text.links",
                                            "&:hover": {
                                                backgroundColor: "transparent",
                                            },
                                        }}
                                    >
                                        <ShoppingBagOutlinedIcon />
                                        <Typography>Move all to cart</Typography>
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Clear Wishlist">
                                    <IconButton
                                        onClick={() => clearWishlist()}
                                        disabled={isClearing}
                                        sx={{
                                            p: 1.2,
                                            color: "text.primary",
                                            "&:hover": {
                                                backgroundColor: "transparent",
                                            },
                                        }}
                                    >
                                        <DeleteOutlinedIcon />
                                        <Typography>
                                            Clear list
                                        </Typography>
                                    </IconButton>
                                </Tooltip>
                            </Box>
                        )}

                    </Box>
                    <Box sx={{
                        mt: 10, display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            md: "repeat(3, 1fr)",
                            lg: "repeat(4, 1fr)",
                        },
                        gap: 3,
                    }}>
                        {data?.items?.map((item) => (
                            <WishlistItem
                                key={item.productId}
                                item={item}
                                onRemove={handeleRemove}
                                isRemoving={isRemoving}
                            />
                        ))}
                    </Box>

                </Box>
            </Container>
        </Box>
    )
}
