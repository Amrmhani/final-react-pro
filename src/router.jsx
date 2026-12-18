import { createBrowserRouter } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Home from "./assets/Home/Home";
import AuthLayout from "./Layout/AuthLayout";
import Login from "./assets/LogIn/Login";
import Register from "./assets/Register/Register";
import ProductsDetails from "./pages/ProductsDetails";
import Cart from "./pages/Cart";
import SendCode from "./assets/SendCode/SendCode";
import ResetPassword from "./assets/ResetPassword/ResetPassword";
import Shop from "./pages/Shop";
import Wishlist from "./pages/Wishlist";
import ProtectedRouter from "./components/ProtectedRouter/ProtectedRouter";
import Checkout from "./pages/Checkout";

const router = createBrowserRouter([
    {
        path:'/',
        element:<MainLayout />,
        children:[
            {
                index:true,element:<Home />
            },
            {
                path:'products/:id',element:<ProductsDetails />
            },
            {
                path:'shop',element:<Shop />
            },
             {
                element: <ProtectedRouter />,
                children: [
                    {
                        path: 'cart',element: <Cart />
                    },
                    {
                        path: 'wishlist',element: <Wishlist />
                    },
                   {
                        path:'checkout',element:<Checkout />
                    },
                ]
            }
            
        ]
    },
{
    element:<AuthLayout/>,
    children:[
    {
    path:'/login',element:<Login />
    },
        {
     path:'/register',element: <Register />
    },
    {
        path:'/send-code',element:<SendCode />
    },
    {
        path:'/reset-password',element:<ResetPassword />
    }
]
}
])


export default router;
