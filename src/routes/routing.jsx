import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Layout from "../layouts/Layout";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import ForgetPassword from "../pages/ForgetPassword";

export const routing = createBrowserRouter([
    {
        path:"/",
        element:<Login/>
    },
    {
        path:"/register",
        element:<Register/>
    },
    {
    path: "/forgot-password",
    element: <ForgetPassword />,
  },
    {
        path:"/app",
        element:<Layout/>,
        children:[{
            path:"home",
            element:<Home/>
        },
        {
            path:"profile",
            element:<Profile/>
        }]
    }
])