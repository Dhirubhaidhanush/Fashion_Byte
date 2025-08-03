import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HeroSection from "./Components/HeroSection/HeroSection.jsx";
import Products from "./Components/Products/Products.jsx";
import ProductDetails from "./Components/ProductDetails/ProductDetails.jsx";
import Cart from "./Components/Cart/Cart.jsx";
import Favorites from "./Components/Favorites/Favorites.jsx";
import { AppProvider } from "./context/AppContext.jsx";

//Format of Creating Nested Routes when you need the header and Footer also when you navigate to other pages you have to use Nested Routes
const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <HeroSection />,
            },
            {
                path: "/Products",
                element: <Products />,
            },
            {
                path: "/products/:id",
                element: <ProductDetails />,
            },
            {
                path: "/cart",
                element: <Cart />,
            },
            {
                path: "/favorites",
                element: <Favorites />,
            },
        ],
    },
]);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <AppProvider>
            <RouterProvider router={router} />
        </AppProvider>
    </StrictMode>
);
