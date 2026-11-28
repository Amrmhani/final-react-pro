import axios from "axios";
import { useAuthstore } from "../store/useAuthStore";
import { useLanguageStore } from "../store/languageStore";

const authAxiosInstance = axios.create({
    baseURL:import.meta.env.VITE_BASEURL,
    headers:{
        "Accept-language":"en"
    }
});

authAxiosInstance.interceptors.request.use((config)=>{
    const token = useAuthstore.getState().token;
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    config.headers["Accept-language"] = useLanguageStore.getState().language;
    return config;
});


export default authAxiosInstance;