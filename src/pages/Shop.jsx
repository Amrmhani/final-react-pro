
import React, { useState } from "react";
import { useProducts } from "../hooks/useProducts";

import {
    Alert,
    Box,
    CircularProgress,
    Container,
    Typography,
    Chip,
    Select,
    MenuItem,
    FormControl,
    IconButton,
    Pagination,
} from "@mui/material";

import GridViewIcon from "@mui/icons-material/GridView";
import ViewListIcon from "@mui/icons-material/ViewList";
import BoltIcon from "@mui/icons-material/Bolt";

import ShopProductCard from "../components/Products/ShopProductCard";
import Filters from "../components/Products/Filters";
import { useCategories } from "../hooks/useCategories";
import useFilters from "../hooks/useFilters";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";

export default function Shop() {
    const { t } = useTranslation();


    const [searchParams, setSearchParams] = useSearchParams();

    const sort = searchParams.get("sort") || "featured";
    const page = Number(searchParams.get("page")) || 1;

    const [viewMode, setViewMode] = useState("grid");

    const {
        categoryId,
        setCategoryId,
        priceRange,
        setPriceRange,
        rate,
        setRate,
        resetFilters,
    } = useFilters();

    const { data: categories = [] } = useCategories();

    const limit = 12;

    const sortOptions = {
        featured: { sortBy: undefined, ascending: true },
        "price-low": { sortBy: "price", ascending: true },
        "price-high": { sortBy: "price", ascending: false },
        name: { sortBy: "name", ascending: true },
        rate: { sortBy: "rate", ascending: false },
    };

    const { data, isLoading, isError } = useProducts({
        page,
        limit,
        ...sortOptions[sort],
        minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
        maxPrice: priceRange[1] < 10000 ? priceRange[1] : undefined,
        rate: rate || undefined,
        categoryId: categoryId || undefined,
    });



    if (isLoading) {
        return <CircularProgress />;
    }

    if (isError) {
        return <Alert severity="error">{t("shop.loadError")}</Alert>;
    }

    return (
        <Box sx={{ width: "100%" }}>
            <Container maxWidth="xl" sx={{ py: 5 }}>

                <Box sx={{ mb: 3 }}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            flexWrap: "wrap",
                            mb: 0.5,
                        }}
                    >
                        <Typography
                            component="h1"
                            sx={{
                                fontSize: { xs: 28, md: 34 },
                                fontWeight: 700,
                                color: "text.primary",
                            }}
                        >
                            {t("shop.title")}
                        </Typography>

                        <Chip
                            label={`${data?.totalCount ?? 0} ${t("shop.productsAvailable")}`}
                            size="small"
                            sx={{
                                bgcolor: "secondary.main",
                                color: "#FFFFFF",
                                fontSize: 9,
                                fontWeight: 700,
                                letterSpacing: 0.5,
                                height: 20,
                            }}
                        />
                    </Box>

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: "text.secondary",
                            maxWidth: 550,
                            lineHeight: 1.6,
                        }}
                    >
                        {t("shop.description")}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        bgcolor: "background.paper",
                        borderRadius: 2,
                        p: 1.5,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        flexWrap: "wrap",
                        border: "1px solid",
                        borderColor: "divider",
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                            {t("shop.showing")}
                        </Typography>

                        <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
                            {data?.totalCount ? 1 : 0}–
                            {Math.min(data?.limit ?? 12, data?.totalCount ?? 0)}
                        </Typography>

                        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                            {t("shop.of")}
                        </Typography>

                        <Typography sx={{ fontSize: 12, fontWeight: 700 }}>
                            {data?.totalCount ?? 0}
                        </Typography>

                        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                            {t("shop.products")}
                        </Typography>

                        <Box
                            sx={{
                                display: { xs: "none", sm: "flex" },
                                alignItems: "center",
                                gap: 0.5,
                                ml: 1,
                            }}
                        >
                            <BoltIcon sx={{ fontSize: 15, color: "primary.main" }} />

                            <Typography sx={{ fontSize: 11, color: "primary.main" }}>
                                {t("shop.readyToDispatch")}
                            </Typography>
                        </Box>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                            {t("shop.sortBy")}
                        </Typography>

                        <FormControl size="small">
                            <Select
                                value={sort}
                                onChange={(e) => {
                                    const params = new URLSearchParams(searchParams);

                                    params.set("sort", e.target.value);
                                    params.set("page", "1");

                                    setSearchParams(params);
                                }}
                                sx={{
                                    minWidth: 125,
                                    fontSize: 12,
                                    bgcolor: "background.accent",
                                    "& .MuiOutlinedInput-notchedOutline": {
                                        border: "none",
                                    },
                                }}
                            >
                                <MenuItem value="featured">
                                    {t("shop.sortOptions.featured")}
                                </MenuItem>

                                <MenuItem value="price-low">
                                    {t("shop.sortOptions.priceLow")}
                                </MenuItem>

                                <MenuItem value="price-high">
                                    {t("shop.sortOptions.priceHigh")}
                                </MenuItem>
                            </Select>
                        </FormControl>

                        <IconButton
                            onClick={() => setViewMode("grid")}
                            sx={{
                                borderRadius: 1,
                                bgcolor:
                                    viewMode === "grid"
                                        ? "action.selected"
                                        : "transparent",
                                color:
                                    viewMode === "grid"
                                        ? "primary.main"
                                        : "text.secondary",
                            }}
                        >
                            <GridViewIcon fontSize="small" />
                        </IconButton>

                        <IconButton
                            onClick={() => setViewMode("list")}
                            sx={{
                                borderRadius: 1,
                                bgcolor:
                                    viewMode === "list"
                                        ? "action.selected"
                                        : "transparent",
                                color:
                                    viewMode === "list"
                                        ? "primary.main"
                                        : "text.secondary",
                            }}
                        >
                            <ViewListIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Box>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "280px minmax(0, 1fr)",
                        },
                        gap: 3,
                        mt: 3,
                        alignItems: "start",
                    }}
                >
                    <Box sx={{ width: "100%" }}>
                        <Filters
                            categories={categories}
                            categoryId={categoryId}
                            setCategoryId={setCategoryId}
                            priceRange={priceRange}
                            setPriceRange={setPriceRange}
                            rate={rate}
                            setRate={setRate}
                            onReset={resetFilters}
                        />
                    </Box>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns:
                                viewMode === "grid"
                                    ? {
                                        xs: "1fr",
                                        sm: "repeat(2, minmax(0, 1fr))",
                                        lg: "repeat(3, minmax(0, 1fr))",
                                    }
                                    : "1fr",
                            gap: 3,
                        }}
                    >
                        {data?.data?.map((product) => (
                            <ShopProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </Box>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        mt: 5,
                        mb: 3,
                    }}
                >
                    <Pagination
                        count={Math.ceil((data?.totalCount ?? 0) / limit)}
                        page={page}
                        onChange={(event, value) => {
                            const params = new URLSearchParams(searchParams);
                            params.set("page", String(value));
                            setSearchParams(params);
                        }}
                        siblingCount={0}
                        boundaryCount={1}
                        color="primary"
                        shape="rounded"
                        size="small"
                        sx={{
                            "& .MuiPagination-ul": {
                                flexWrap: "nowrap",
                            },
                        }}
                    />
                </Box>

            </Container>
        </Box>
    );
}
