import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { Link, useParams } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const ProductDetails = () => {
    const { id } = useParams();
    const {
        addToCart,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        isInCart,
    } = useAppContext();

    const [data, SetData] = useState([]);
    const [isLoading, SetIsLoading] = useState(true);
    //Destructuring method of Data;
    const { category, image, rating, title, price, description } = data;

    useEffect(() => {
        fetchproductDetails();
    }, []);

    const fetchproductDetails = async () => {
        try {
            SetIsLoading(true);
            const res = await fetch("https://fakestoreapi.com/products/" + id);
            const resData = await res.json();
            SetData(resData);
            console.log(resData);
        } catch (error) {
            alert("Error message Occured");
        } finally {
            SetIsLoading(false);
        }
    };
    console.log(data);

    if (isLoading) {
        return (
            <p className="flex flex-row justify-center items-center uppercase font-[900] gap-4 text-[30px] text-black py-5 font-[Roboto]">
                Loading Now...
            </p>
        );
    } else {
        return (
            <>
                <section className="py-8 md:py-16 bg-white antialiased">
                    <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
                        <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
                            <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
                                <img
                                    className="w-full rounded-lg dark:hidden"
                                    src={image}
                                    alt=""
                                />
                                <img
                                    className="w-full rounded-lg hidden dark:block"
                                    src={image}
                                    alt=""
                                />
                            </div>
                            <div className="mt-6 sm:mt-8 lg:mt-0">
                                <h1 className="font-[Roboto] text-black font-[900] text-[30px]">
                                    {title}
                                </h1>
                                <div className="mt-4 sm:items-center sm:gap-4 sm:flex">
                                    <p className="font-[Roboto] text-black font-[500] text-[20px]">
                                        {price}
                                    </p>
                                    <div className="flex items-center gap-2 mt-2 sm:mt-0">
                                        <div className="flex items-center gap-1">
                                            <svg
                                                className="w-4 h-4 text-yellow-300"
                                                aria-hidden="true"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width={24}
                                                height={24}
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                                            </svg>
                                            <svg
                                                className="w-4 h-4 text-yellow-300"
                                                aria-hidden="true"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width={24}
                                                height={24}
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                                            </svg>
                                            <svg
                                                className="w-4 h-4 text-yellow-300"
                                                aria-hidden="true"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width={24}
                                                height={24}
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                                            </svg>
                                            <svg
                                                className="w-4 h-4 text-yellow-300"
                                                aria-hidden="true"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width={24}
                                                height={24}
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                                            </svg>
                                            <svg
                                                className="w-4 h-4 text-yellow-300"
                                                aria-hidden="true"
                                                xmlns="http://www.w3.org/2000/svg"
                                                width={24}
                                                height={24}
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                                            </svg>
                                        </div>
                                        <p className="font-[Roboto] text-black font-[500] text-[18px]">
                                            (rating)
                                        </p>
                                        <a
                                            href="#"
                                            className="font-[Roboto] text-black font-[500] text-[18px] hover:underline"
                                        >
                                            {rating.count}
                                        </a>
                                    </div>
                                </div>
                                <div className="mt-6 sm:gap-4 sm:items-center sm:flex sm:mt-8">
                                    <button
                                        onClick={() =>
                                            isFavorite(data.id)
                                                ? removeFromFavorites(data.id)
                                                : addToFavorites(data)
                                        }
                                        className={`flex items-center justify-center font-[18px] py-2.5 px-5 text-sm font-[Roboto] rounded-lg ${
                                            isFavorite(data.id)
                                                ? "text-white bg-red-600 hover:bg-red-700"
                                                : "text-white bg-blue-800 hover:bg-blue-900"
                                        }`}
                                    >
                                        <svg
                                            className="w-5 h-5 -ms-2 me-2"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            width={24}
                                            height={24}
                                            fill={
                                                isFavorite(data.id)
                                                    ? "currentColor"
                                                    : "none"
                                            }
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M12.01 6.001C6.5 1 1 8 5.782 13.001L12.011 20l6.23-7C23 8 17.5 1 12.01 6.002Z"
                                            />
                                        </svg>
                                        {isFavorite(data.id)
                                            ? "Remove from favorites"
                                            : "Add to favorites"}
                                    </button>
                                    <button
                                        onClick={() => addToCart(data)}
                                        className={`text-white mt-4 sm:mt-0 font-[Roboto] font-[18px] rounded-lg text-sm px-5 py-2.5 flex items-center justify-center ${
                                            isInCart(data.id)
                                                ? "bg-green-600 hover:bg-green-700"
                                                : "bg-blue-800 hover:bg-blue-900"
                                        }`}
                                    >
                                        <svg
                                            className="w-5 h-5 -ms-2 me-2"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            width={24}
                                            height={24}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6"
                                            />
                                        </svg>
                                        {isInCart(data.id)
                                            ? "In Cart"
                                            : "Add to cart"}
                                    </button>
                                </div>
                                <hr className="my-6 md:my-8 border-gray-200 dark:border-gray-800" />
                                <p className="mb-6 text-black font-[Roboto] font-[500] text-[16px]">
                                    {description}
                                </p>
                                <p className="text-blue-800 font-[Roboto] font-[500] text-[16px]">
                                    {description}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    }
};

export default ProductDetails;
