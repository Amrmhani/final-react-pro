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
import ProfileInfo from "./pages/Profile/ProfileInfo";
import ProfileLayout from "./pages/Profile/ProfileLayout";
import ProfileOrders from "./pages/Profile/ProfileOrders";
import Collections from "./pages/Collections";
import Brands from "./pages/Brands";
import BrandDetails from "./pages/BrandDetails";
import AllCategories from "./pages/AllCategories";

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true, element: <Home />
            },
            {
                path: 'products/:id', element: <ProductsDetails />
            },
            {
                path: 'shop', element: <Shop />
            },
            {
                path: 'collections/:categoryId', element: <Collections />
            },
            {
                path: 'brands', element: <Brands />
            },
            {
                path: "brands/:brandId",element: <BrandDetails />
            },
            {
                path:'allCategories',element:<AllCategories />
            },
            {
                element: <ProtectedRouter />,
                children: [
                    {
                        path: 'cart', element: <Cart />
                    },
                    {
                        path: 'wishlist', element: <Wishlist />
                    },
                    {
                        path: 'checkout', element: <Checkout />
                    },
                    {
                        path: 'profile', element: <ProfileLayout />,
                        children: [
                            { index: true, element: <ProfileInfo /> },
                            { path: "orders", element: <ProfileOrders /> },
                        ]
                    },
                ]
            }

        ]
    },
    {
        element: <AuthLayout />,
        children: [
            {
                path: '/login', element: <Login />
            },
            {
                path: '/register', element: <Register />
            },
            {
                path: '/send-code', element: <SendCode />
            },
            {
                path: '/reset-password', element: <ResetPassword />
            }
        ]
    }
])


export default router;
