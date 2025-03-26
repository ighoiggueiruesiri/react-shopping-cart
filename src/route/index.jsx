import { useRoutes } from "react-router-dom";
import Layout from "../layout";
import ProductCart from "../pages/cart";
import ProductDetails from "../pages/product_details";
import ProductList from "../pages/product_list";
import NotFound from "../not_found"; 
import Home from "../pages/home";

export default function CustomRoutes(){

    const element = useRoutes([
        {
            path: "/",
            element:<Home/>
        },
        {
            path: "/shop",
            element:<Layout/>,
            children:[
                {
                    path:"product_list",
                    element: <ProductList/>
                },
                {
                    path:"product_details/:id",
                    element: <ProductDetails/>
                },
                {
                    path:"product_cart",
                    element: <ProductCart/>
                },
            ]
        },
        {
            path: "*",
            element: <NotFound/>
        }
    ])

    return element;
}