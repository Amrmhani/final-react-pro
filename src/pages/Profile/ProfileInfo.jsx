import React, { useState } from 'react';
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Divider,
    InputAdornment,
    Skeleton,
    Stack,
    TextField,
    Typography,
} from '@mui/material';

import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

import useProfile from '../../hooks/useProfile';
import useUpdateProfile from '../../hooks/useUpdateProfile';

import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

const getInitials = (name = '') =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('') || '?';

function InfoRow({ icon, label, value }) {
    return (
        <Stack direction="row" spacing={2} alignItems="center" py={1.75}>
            <Avatar
                variant="rounded"
                sx={{
                    width: 40,
                    height: 40,
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    opacity: 0.9,
                    borderRadius: 2,
                }}
            >
                {icon}
            </Avatar>

            <Box minWidth={0}>
                <Typography variant="caption" color="text.secondary">
                    {label}
                </Typography>
                <Typography
                    variant="body1"
                    fontWeight={600}
                    noWrap
                    color={value ? 'text.primary' : 'text.disabled'}
                >
                    {value || 'Not provided'}
                </Typography>
            </Box>
        </Stack>
    );
}

function ProfileSkeleton() {
    return (
        <Card variant="outlined" sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <Skeleton variant="rectangular" height={110} />
            <Box p={3} pt={0}>
                <Skeleton
                    variant="circular"
                    width={88}
                    height={88}
                    sx={{ mt: -5.5, border: '4px solid #fff' }}
                />
                <Skeleton width="40%" height={36} sx={{ mt: 1 }} />
                <Skeleton width="60%" />
                <Skeleton height={60} sx={{ mt: 3 }} />
                <Skeleton height={60} />
                <Skeleton height={60} />
            </Box>
        </Card>
    );
}

export default function ProfileInfo() {
    const {t} = useTranslation();
    const { data, isLoading, isError } = useProfile();
    const { mutate: updateProfile, isPending } = useUpdateProfile();

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        city: '',
    });

    const handleEdit = () => {
        setFormData({
            fullName: data?.fullName || '',
            phoneNumber: data?.phoneNumber || '',
            city: data?.city || '',
        });
        setIsEditing(true);
    };

    const handleCancel = () => setIsEditing(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        updateProfile(formData, {
            onSuccess: () => {
                toast.success(t("profile.profileUpdated"));
                setIsEditing(false);
            },
            onError: () => {
                toast.error(t("profile.profileUpdateFailed"));
            },
        });
    };

    if (isLoading) return <ProfileSkeleton />;

    if (isError) {
        return (
            <Alert severity="error" sx={{ borderRadius: 2 }}>
                {t("profile.loadProfileFailed")}
            </Alert>
        );
    }

    return (
        <Card
            variant="outlined"
            sx={{
                borderRadius: 3,
                overflow: 'hidden',
                borderColor: 'divider',
            }}
        >
            <Box
                sx={{
                    height: 110,
                    background: (theme) =>
                        `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.light} 100%)`,
                }}
            />

            <Box sx={{ px: { xs: 2.5, sm: 4 }, pb: 4 }}>
                <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    justifyContent="space-between"
                    alignItems={{ xs: 'flex-start', sm: 'flex-end' }}
                    spacing={2}
                >
                    <Stack direction="row" spacing={2} alignItems="flex-end">
                        <Avatar
                            sx={{
                                width: 96,
                                height: 96,
                                mt: -6,
                                fontSize: 34,
                                fontWeight: 700,
                                bgcolor: 'background.paper',
                                color: 'primary.main',
                                border: '4px solid',
                                borderColor: 'background.paper',
                                boxShadow: 3,
                            }}
                        >
                            {getInitials(data?.fullName)}
                        </Avatar>

                        <Box pb={0.5}>
                            <Typography variant="h5" fontWeight={700} lineHeight={1.2}>
                                {data?.fullName ||  t("profile.yourName")}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                {data?.email}
                            </Typography>
                        </Box>
                    </Stack>

                    {!isEditing && (
                        <Button
                            variant="contained"
                            size="small"
                            disableElevation
                            startIcon={<EditOutlinedIcon />}
                            onClick={handleEdit}
                            sx={{
                                borderRadius: 2,
                                textTransform: 'none',
                                fontWeight: 600,
                                px: 2,
                                py: 0.5,
                                fontSize: 13,
                            }}
                        >
                            {t("profile.editProfile")}
                        </Button>
                    )}
                </Stack>

                <Divider sx={{ my: 3 }}>
                    <Chip
                        size="small"
                        label={isEditing ? t("profile.editing") : t("profile.personalInformation")}
                        color={isEditing ? 'primary' : 'default'}
                        variant={isEditing ? 'filled' : 'outlined'}
                    />
                </Divider>

                {!isEditing && (
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                            columnGap: 4,
                        }}
                    >
                        <InfoRow
                            icon={<PersonOutlinedIcon fontSize="small" />}
                            label={t("profile.fullName")}
                            value={data?.fullName}
                        />
                        <InfoRow
                            icon={<MailOutlinedIcon fontSize="small" />}
                            label={t("profile.emailAddress")}
                            value={data?.email}
                        />
                        <InfoRow
                            icon={<PhoneOutlinedIcon fontSize="small" />}
                            label={t("profile.phoneNumber")}
                            value={data?.phoneNumber}
                        />
                        <InfoRow
                            icon={<LocationOnOutlinedIcon fontSize="small" />}
                            label={t("profile.city")}
                            value={data?.city}
                        />
                    </Box>
                )}

                {isEditing && (
                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
                            gap: 2.5,
                        }}
                    >
                        <TextField
                            label={t("profile.fullName")}
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            disabled={isPending}
                            required
                            fullWidth
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PersonOutlinedIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <TextField
                            label={t("profile.emailAddress")}
                            value={data?.email || ''}
                            disabled
                            fullWidth
                            helperText={t("profile.emailCannotBeChanged")}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockOutlinedIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <TextField
                            label={t("profile.phoneNumber")}
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            disabled={isPending}
                            fullWidth
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <PhoneOutlinedIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <TextField
                            label={t("profile.city")}
                            name="city"
                            value={formData.city}
                            onChange={handleChange}
                            disabled={isPending}
                            placeholder={t("profile.enterYourCity")}
                            fullWidth
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LocationOnOutlinedIcon fontSize="small" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <Stack
                            direction="row"
                            spacing={1.5}
                            justifyContent="flex-end"
                            sx={{ gridColumn: '1 / -1', mt: 1 }}
                        >
                            <Button
                                variant="outlined"
                                color="inherit"
                                startIcon={<CloseOutlinedIcon />}
                                onClick={handleCancel}
                                disabled={isPending}
                                sx={{ borderRadius: 2, textTransform: 'none' }}
                            >
                                {t("profile.cancel")}
                            </Button>

                            <Button
                                type="submit"
                                variant="contained"
                                disableElevation
                                disabled={isPending}
                                startIcon={
                                    isPending ? (
                                        <CircularProgress size={18} color="inherit" />
                                    ) : (
                                        <SaveOutlinedIcon />
                                    )
                                }
                                sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
                            >
                                {isPending ? t("profile.saving") : t("profile.saveChanges")}
                            </Button>
                        </Stack>
                    </Box>
                )}
            </Box>
        </Card>
    );
}