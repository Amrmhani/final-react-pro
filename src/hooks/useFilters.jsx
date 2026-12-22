
import { useSearchParams } from "react-router-dom";

export default function useFilters() {
    const [searchParams, setSearchParams] = useSearchParams();

    const categoryId = searchParams.get("categoryId") || "";

    const minPrice = Number(searchParams.get("minPrice")) || 0;
    const maxPrice = Number(searchParams.get("maxPrice")) || 10000;

    const priceRange = [minPrice, maxPrice];

    const rate = searchParams.get("rate") || "";

    const updateFilters = (updates) => {
        const params = new URLSearchParams(searchParams);

        Object.entries(updates).forEach(([key, value]) => {
            if (
                value === "" ||
                value === null ||
                value === undefined
            ) {
                params.delete(key);
            } else {
                params.set(key, String(value));
            }
        });

        params.set("page", "1");

        setSearchParams(params);
    };

    const setCategoryId = (value) => {
        updateFilters({ categoryId: value });
    };

    const setPriceRange = (value) => {
        updateFilters({
            minPrice: value[0] > 0 ? value[0] : null,
            maxPrice: value[1] < 10000 ? value[1] : null,
        });
    };

    const setRate = (value) => {
        updateFilters({ rate: value });
    };

    const resetFilters = () => {
        const params = new URLSearchParams(searchParams);

        params.delete("categoryId");
        params.delete("minPrice");
        params.delete("maxPrice");
        params.delete("rate");

        params.set("page", "1");

        setSearchParams(params);
    };

    return {
        categoryId,
        setCategoryId,
        priceRange,
        setPriceRange,
        rate,
        setRate,
        resetFilters,
    };
}
