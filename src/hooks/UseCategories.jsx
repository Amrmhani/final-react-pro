
import { useQuery } from "@tanstack/react-query";
import authAxiosInstance from '../api/authAxiosInstance';
import { useLanguageStore } from "../store/languageStore";

export const useCategories = () => {
  const language = useLanguageStore((state) => state.language);

  const getCategories = async () => {
    const response = await authAxiosInstance.get("Categories", {
      params: {
        page: 1,
        limit: 14,
      },
    });

    return response.data.response.data;
  };

  return useQuery({
    queryKey: ["Categories", language],
    queryFn: getCategories,
    staleTime: 1000 * 60 * 60 * 24 * 3,
  });
};
