import { Box, IconButton, Paper, Typography } from '@mui/material'
import React from 'react'
import useUpdateCartItem from '../../hooks/useUpdateCartItem';
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from '@mui/icons-material/Delete';
import useRemoveItemCart from '../../hooks/useRemoveItemCart';
import { toast } from 'react-toastify';



export default function CartItem({ item }) {
    const { mutate: updateCartItem, isPending } = useUpdateCartItem();
    const { mutate: removeCartItem, isPending: isRemovePending } = useRemoveItemCart();

    const handeleIncrease = () => {
        updateCartItem({ productId: item.productId, count: item.count + 1 })
    }
    const handeleDecrease = () => {
        updateCartItem({ productId: item.productId, count: item.count - 1 })
    }

   const handeleRemove = () => {
    removeCartItem(item.productId, {
        onSuccess: () => toast.success('Item removed from cart'),
        onError: () => toast.error('Failed to remove item from cart'),
    });
};




const DESKTOP = "@media (min-width:1001px)";

   return (
    <Paper
        sx={{
            p: 2,
            mb: 2,
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) auto",
            gridTemplateAreas: `
                "product delete"
                "price quantity"
            `,
            alignItems: "center",
            gap: 2,
            width: "100%",
            boxSizing: "border-box",

            [DESKTOP]: {
                gridTemplateColumns:
                    "minmax(0, 2.4fr) minmax(100px, 0.7fr) minmax(130px, 0.8fr) minmax(130px, 0.8fr)",
                gridTemplateAreas: `"product price quantity total"`,
            },
        }}
    >
        <Box
            sx={{
                gridArea: "product",
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                minWidth: 0,
            }}
        >
            {item.image && (
                <Box
                    component="img"
                    src={item.image}
                    alt={item.productName}
                    sx={{
                        width: 75,
                        height: 75,
                        objectFit: "contain",
                        borderRadius: 1,
                        flexShrink: 0,
                    }}
                />
            )}

            <Typography fontWeight={600} sx={{ color: "text.tertiary" }}>
                {item.productName}
            </Typography>
        </Box>

        <Box
            sx={{
                gridArea: "price",
                textAlign: "left",
                [DESKTOP]: { textAlign: "center" },
            }}
        >
            <Typography fontWeight={600} sx={{ color: "text.tertiary" }}>
                ${item.price}
            </Typography>
        </Box>

        <Box
            sx={{
                gridArea: "quantity",
                display: "flex",
                justifyContent: "flex-end",
                [DESKTOP]: { justifyContent: "center" },
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 1,
                }}
            >
                <IconButton
                    onClick={handeleDecrease}
                    disabled={isPending || item.count === 1}
                    size="small"
                    sx={{ color: "text.tertiary" }}
                >
                    <RemoveIcon fontSize="small" />
                </IconButton>

                <Typography
                    sx={{
                        color: "text.tertiary",
                        minWidth: 20,
                        textAlign: "center",
                    }}
                >
                    {item.count}
                </Typography>

                <IconButton
                    onClick={handeleIncrease}
                    disabled={isPending}
                    size="small"
                    sx={{ color: "text.tertiary" }}
                >
                    <AddIcon fontSize="small" />
                </IconButton>
            </Box>
        </Box>

        <Box
            sx={{
                gridArea: "total",
                display: "none",
                [DESKTOP]: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 1,
                },
            }}
        >
            <Typography
                fontWeight={600}
                sx={{ color: "text.tertiary", whiteSpace: "nowrap" }}
            >
                ${item.totalPrice}
            </Typography>

            <IconButton
                onClick={handeleRemove}
                disabled={isRemovePending}
                size="small"
                sx={{ color: "text.secondary" }}
            >
                <DeleteIcon fontSize="small" />
            </IconButton>
        </Box>

        <IconButton
            onClick={handeleRemove}
            disabled={isRemovePending}
            size="small"
            sx={{
                gridArea: "delete",
                justifySelf: "end",
                alignSelf: "start",
                color: "text.secondary",
                [DESKTOP]: { display: "none" },
            }}
        >
            <DeleteIcon fontSize="small" />
        </IconButton>
    </Paper>
  );




}
