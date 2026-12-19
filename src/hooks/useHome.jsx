
import { useQuery } from "@tanstack/react-query";
import authAxiosInstance from "../api/authAxiosInstance";
import { useLanguageStore } from "../store/languageStore";

export const useHome = () => {
  const language = useLanguageStore(
    (state) => state.language
  );

  const getHome = async () => {
    const response = await authAxiosInstance.get("Home", {
      params: {
        limit: 10,
        sectionLimit: 8,
      },
    });

    return response.data.response ?? response.data;
  };

  return useQuery({
    queryKey: ["home", language],
    queryFn: getHome,
    staleTime: 5 * 60 * 1000,
  });
};
