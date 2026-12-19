import { useState } from "react";

export default function useFilters() {
    const [categoryId, setCategoryId] = useState("");
    const [priceRange, setPriceRange] = useState([0, 10000]);
    const [rate, setRate] = useState("");

    const resetFilters = () => {
        setCategoryId("");
        setPriceRange([0, 10000]);
        setRate("");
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