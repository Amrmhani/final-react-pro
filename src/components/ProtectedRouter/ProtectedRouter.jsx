import React from 'react'
import { useAuthstore } from '../../store/useAuthStore'
import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRouter() {
  
    const token = useAuthstore((state)=>state.token);

    if(!token){
        return <Navigate to='/login' />
    }
    
    
    return <Outlet />;
}
