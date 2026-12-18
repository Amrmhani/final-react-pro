
import React from 'react';
import {
    Box,
    Typography,
    Paper,
    CircularProgress,
    Alert,
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';

import useProfile from '../../hooks/useProfile';

export default function ProfileOrders() {
    const { data, isLoading, isError } = useProfile();

    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" py={5}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return <Alert severity="error">Failed to load orders.</Alert>;
    }

    const orders = data?.orders || [];

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'pending':
                return 'warning';
            case 'completed':
                return 'success';
            case 'cancelled':
                return 'error';
            default:
                return 'default';
        }
    };

    const getPaymentColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'paid':
                return 'success';
            case 'unpaid':
                return 'error';
            default:
                return 'default';
        }
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString();
    };

    return (
        <Box>
            <Box mb={3}>
                <Typography variant="h5" fontWeight={700}>
                    My Orders
                </Typography>

                <Typography color="text.secondary" variant="body2">
                    View and track your previous orders
                </Typography>
            </Box>

            {orders.length === 0 ? (
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                    <Typography color="text.secondary">
                        You haven't placed any orders yet.
                    </Typography>
                </Paper>
            ) : (
                <TableContainer component={Paper} elevation={0}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Order ID</TableCell>
                                <TableCell>Amount Paid</TableCell>
                                <TableCell>Payment</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Order Date</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell>
                                        #{order.id}
                                    </TableCell>

                                    <TableCell>
                                        {Number(order.amountPaid).toFixed(2)}
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={order.paymentStatus || 'Unknown'}
                                            color={getPaymentColor(order.paymentStatus)}
                                            size="small"
                                        />
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={order.status || 'Unknown'}
                                            color={getStatusColor(order.status)}
                                            size="small"
                                        />
                                    </TableCell>

                                    <TableCell>
                                        {formatDate(order.orderDate)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
}
