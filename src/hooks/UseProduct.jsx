import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useLanguageStore } from "../store/languageStore";
import axiosInstance from "../api/axiosInstance";

export default function useProduct(id){
       const language = useLanguageStore((state)=>state.language);
    
    const getProductDetails=async()=>{
        const response = await axiosInstance.get(`https://knowledgeshop.runasp.net/api/Products/${id}`,
            {headers: {
          "Accept-Language": "en",
        }
    }
        )
        return response.data.response;
    }
    

    return useQuery({
        queryKey: ["product",id,language],
        queryFn:getProductDetails,
        staleTime:1000 * 60 * 5
    });
}