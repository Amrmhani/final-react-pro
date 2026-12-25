import { Alert, Box, CircularProgress, Container, IconButton, Tooltip, Typography } from '@mui/material'
import React from 'react'
import useWishlist from '../hooks/useWishlist';
import useRemoveWishlist from '../hooks/useRemoveWishlist';
import useClearWishlist from '../hooks/useClearWishlist';
import WishlistItem from '../components/Wishlist/WishlistItem';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import useAddToCart from "../hooks/useAddToCart";
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';

export default function Wishlist() {
    const { data, isLoading, isError } = useWishlist();

    const { mutate: removeWishlist, isPending: isRemoving } = useRemoveWishlist();

    const { mutate: clearWishlist, isPending: isClearing } = useClearWishlist();

    const { mutateAsync: addToCart, isPending: isAddingAll } = useAddToCart();

    const { t } = useTranslation();

    if (isLoading) {
        return <CircularProgress />
    }

    if (isError) {
        return <Alert>{t("wishlist.loadingError")}</Alert>
    }
    if (!data?.items?.length) {
        return (
            <Container maxWidth="md" sx={{ py: 8 }}>
                <Alert severity="info" sx={{ mb: 3 }}>
                    {t("wishlist.emptyWishlist")}
                </Alert>
            </Container>
        );
    }
    const handleMoveAllToCart = async () => {
        for (const item of data?.items || []) {
            await addToCart(item.productId);
        }
    };

    const handeleRemove = (productId) => {
        removeWishlist(productId, {
            onSuccess: () => toast.success("Product removed from wishlist"),
            onError: () => toast.error("Failed to remove product"),
        });
    };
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
                                {t("wishlist.title")}
                            </Typography>
                            <Typography className="font-secondery"
                                sx={{
                                    fontSize: 14,
                                    color: "text.primary",
                                }}>
                                {t("wishlist.description")}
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
                                        <Typography>{t("wishlist.moveAll")}</Typography>
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title={t("wishlist.moveAllTooltip")}>
                                    <IconButton
                                        onClick={() => {
                                            clearWishlist(undefined, {
                                                onSuccess: () => toast.success("Wishlist cleared successfully"),
                                                onError: () => toast.error("Failed to clear wishlist"),
                                            });
                                        }}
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
                                        <Typography>{t("wishlist.clearList")}</Typography>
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
