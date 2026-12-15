import { Box, IconButton, Paper, Typography} from '@mui/material'
import React from 'react'
import useUpdateCartItem from '../../hooks/useUpdateCartItem';
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from '@mui/icons-material/Delete';
import useRemoveItemCart from '../../hooks/useRemoveItemCart';
import { toast } from 'react-toastify';



export default function CartItem({item}) {
    const {mutate:updateCartItem , isPending} = useUpdateCartItem();
    const {mutate:removeCartItem,isPending:isRemovePending} = useRemoveItemCart();

    const handeleIncrease = ()=>{
        updateCartItem({productId:item.productId , count: item.count + 1})
    }
    const handeleDecrease = ()=>{
        updateCartItem({productId:item.productId , count: item.count - 1})
    }

    const handeleRemove = ()=>{
        removeCartItem(item.productId),{
            onSuccess:()=>{
                toast.success('Item removed from cart');
            },
            onError:()=>{
                toast.error('Failed to remove item from cart')
            }
        }
    }
    

  
return (
    <Paper
        sx={{
            p: 2,
            mb: 2,
            display: "grid",
            gridTemplateColumns: "2fr 0.7fr 0.8fr 0.6fr",
            alignItems: "center",
            gap: 1,
        }}
    >
        {/* Product Details */}
        <Box>
            <Typography fontWeight={600}>
                {item.productName}
            </Typography>
        </Box>

        {/* Unit Price */}
        <Box sx={{ textAlign: "center" }}>
            <Typography
                sx={{ display: { xs: "block", md: "none" }, color: "text.secondary", fontSize: 12 }}
            >
                UNIT PRICE
            </Typography>
            <Typography>
                ${item.price}
            </Typography>
        </Box>

        {/* Quantity */}
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Typography
                sx={{ display: { xs: "block", md: "none" }, color: "text.secondary", fontSize: 12 }}
            >
                QUANTITY
            </Typography>

            <Box sx={{
                display: "flex",
                alignItems: "center",
                border: 1,
                borderColor: "divider",
                borderRadius: 1,
            }}>
                <IconButton
                    onClick={handeleDecrease}
                    disabled={isPending || item.count === 1}
                    size="small"
                >
                    <RemoveIcon fontSize="small" />
                </IconButton>

                <Typography>{item.count}</Typography>

                <IconButton
                    onClick={handeleIncrease}
                    disabled={isPending}
                    size="small"
                >
                    <AddIcon fontSize="small" />
                </IconButton>
            </Box>
        </Box>

        {/* Total */}
       <Box
    sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    }}
>
    <Typography
        sx={{
            display: { xs: "block", md: "none" },
            color: "text.secondary",
            fontSize: 12,
        }}
    >
        TOTAL
    </Typography>

    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        <Typography fontWeight={600}>
            ${item.totalPrice}
        </Typography>

        <IconButton
            onClick={handeleRemove}
            disabled={isRemovePending}
            size="small"
        >
            <DeleteIcon fontSize="small" />
        </IconButton>
    </Box>
</Box>
    </Paper>
);

}
