
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import { useLanguageStore } from "../store/languageStore";

export const useProducts = ({
  page = 1,
  limit = 12,
  sortBy,
  ascending = true,
} = {}) => {
  const language = useLanguageStore((state) => state.language);

  const getProducts = async () => {
    const response = await axiosInstance.get("Products", {
      params: {
        page,
        limit,
        sortBy,
        ascending,
      },
    });

    return response.data.response;
  };

  return useQuery({
    queryKey: ["Products", language, page, limit, sortBy, ascending],
    queryFn: getProducts,
    staleTime: 5 * 60 * 1000,
  });
};
