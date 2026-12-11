
import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../api/axiosInstance";
import { useLanguageStore } from "../store/languageStore";

export const useHome = () => {
  const language = useLanguageStore(
    (state) => state.language
  );

  const getHome = async () => {
    const response = await axiosInstance.get("Home", {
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
