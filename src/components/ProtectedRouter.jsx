import React from 'react'
import { useAuthstore } from '../store/useAuthStore'
import { Navigate } from 'react-router-dom';

export default function ProtectedRouter({children}) {
  
    const token = useAuthstore((state)=>state.token);

    if(!token){
        return <Navigate to='/login' />
    }
    
    
    return children;
}
