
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
import { useTranslation } from 'react-i18next';

export default function ProfileOrders() {
    const { data, isLoading, isError } = useProfile();

    const { t } = useTranslation();
    if (isLoading) {
        return (
            <Box display="flex" justifyContent="center" py={5}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError) {
        return <Alert severity="error">
            {t("profileOrders.loadingError")}
        </Alert>;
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
                    {t("profileOrders.title")}
                </Typography>

                <Typography color="text.secondary" variant="body2">
                    {t("profileOrders.description")}
                </Typography>
            </Box>

            {orders.length === 0 ? (
                <Paper sx={{ p: 4, textAlign: 'center' }}>
                    <Typography color="text.secondary">
                        {t("profileOrders.empty")}
                    </Typography>
                </Paper>
            ) : (
                <TableContainer component={Paper} elevation={0}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>{t("profileOrders.orderId")}</TableCell>
                                <TableCell>{t("profileOrders.amountPaid")}</TableCell>
                                <TableCell>{t("profileOrders.payment")}</TableCell>
                                <TableCell>{t("profileOrders.status")}</TableCell>
                                <TableCell>{t("profileOrders.orderDate")}</TableCell>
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
                                            label={
                                                order.paymentStatus
                                                    ? t(`profileOrders.paymentStatus.${order.paymentStatus.toLowerCase()}`, {
                                                        defaultValue: order.paymentStatus
                                                    })
                                                    : t("profileOrders.unknown")
                                            }
                                            color={getPaymentColor(order.paymentStatus)}
                                            size="small"
                                        />
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={
                                                order.status
                                                    ? t(`profileOrders.orderStatus.${order.status.toLowerCase()}`, {
                                                        defaultValue: order.status
                                                    })
                                                    : t("profileOrders.unknown")
                                            }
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
