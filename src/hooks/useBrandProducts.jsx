
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";

export default function useBrandProducts(brandId) {
    const getBrandProducts = async () => {
        const response = await axiosInstance.get("Products", {
            params: {
                brandId,
            },
        });

        const result = response.data.response;

        return Array.isArray(result) ? result : result?.data ?? [];
    };

    return useQuery({
        queryKey: ["BrandProducts", brandId],
        queryFn: getBrandProducts,
        enabled: !!brandId,
    });
}
