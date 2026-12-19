
import { useQuery } from "@tanstack/react-query";
import authAxiosInstance from "../api/authAxiosInstance";
import { useLanguageStore } from "../store/languageStore";

export const useProducts = ({
  page = 1,
  limit = 12,
  sortBy,
  ascending = true,
  minPrice,
  maxPrice,
  rate,
  categoryId,
} = {}) => {
  const language = useLanguageStore((state) => state.language);

  const getProducts = async () => {
    const response = await authAxiosInstance.get("Products", {
      params: {
        page,
        limit,
        sortBy,
        ascending,
        minPrice,
        maxPrice,
        rate,
        categoryId,
      },
    });

    return response.data.response;
  };

  return useQuery({
    queryKey: ["Products", language, page, limit, sortBy, ascending,
      minPrice, maxPrice, rate, categoryId,],
    queryFn: getProducts,
    staleTime: 5 * 60 * 1000,
    placeholderData: (previousData) => previousData,
  });
};
