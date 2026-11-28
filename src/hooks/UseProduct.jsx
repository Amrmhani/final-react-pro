import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { useLanguageStore } from "../store/languageStore";

export default function UseProduct(id){
       const language = useLanguageStore((state)=>state.language);
    
    const getProductDetails=async()=>{
        const response = await axios.get(`https://knowledgeshop.runasp.net/api/Products/${id}`,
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