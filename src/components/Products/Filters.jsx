
import {
    Box,
    Typography,
    Divider,
    FormControlLabel,
    RadioGroup,
    Radio,
    Slider,
    Button,
} from "@mui/material";

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Filters({
    categories = [],
    categoryId,
    setCategoryId,
    priceRange,
    setPriceRange,
    rate,
    setRate,
    onReset,
}) {
    const { t } = useTranslation();
    const [localPriceRange, setLocalPriceRange] = useState(priceRange);

    useEffect(() => {
        setLocalPriceRange(priceRange);
    }, [priceRange]);
    return (
        <Box
            sx={{
                width: "100%",
                p: 2.5,
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "background.paper",
            }}
        >
            <Box display="flex" justifyContent="space-between" mb={2}>
                <Typography fontSize={18} fontWeight={700}>
                    {t("filters.title")}
                </Typography>

                <Button size="small" onClick={onReset}>
                    {t("filters.clearAll")}
                </Button>
            </Box>

            <Divider sx={{ mb: 2 }} />

            <Typography fontWeight={700} fontSize={14} mb={1}>
                {t("filters.category")}
            </Typography>

            <RadioGroup
                value={categoryId === "" ? "" : String(categoryId)}
                onChange={(e) =>
                    setCategoryId(e.target.value ? Number(e.target.value) : "")
                }
            >
                {categories.map((category) => (
                    <FormControlLabel
                        key={category.id}
                        value={String(category.id)}
                        control={<Radio size="small" />}
                        label={
                            <Typography fontSize={13}>
                                {category.name}
                            </Typography>
                        }
                    />
                ))}
            </RadioGroup>

            <Divider sx={{ my: 2 }} />

            <Typography fontWeight={700} fontSize={14} mb={1}>
                {t("filters.priceRange")}
            </Typography>

            <Slider
                value={localPriceRange}
                onChange={(e, newValue) => setLocalPriceRange(newValue)}
                onChangeCommitted={(e, newValue) => setPriceRange(newValue)}
                min={0}
                max={10000}
                valueLabelDisplay="auto"
            />

            <Box display="flex" justifyContent="space-between">
                <Typography fontSize={12} color="text.secondary">
                    ${localPriceRange[0]}
                </Typography>

                <Typography fontSize={12} color="text.secondary">
                    ${localPriceRange[1]}
                </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Typography fontWeight={700} fontSize={14} mb={1}>
                {t("filters.customerRating")}
            </Typography>

            <RadioGroup
                value={rate === "" ? "" : String(rate)}
                onChange={(e) => setRate(Number(e.target.value))}
            >
                {[4, 3, 2, 1].map((rating) => (
                    <FormControlLabel
                        key={rating}
                        value={String(rating)}
                        control={<Radio size="small" />}
                        label={
                            <Typography fontSize={13}>
                                 {t("filters.starsAndUp", { count: rating })}
                            </Typography>
                        }
                    />
                ))}
            </RadioGroup>
        </Box>
    );
}
