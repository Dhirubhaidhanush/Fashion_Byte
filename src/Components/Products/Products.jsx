import React from "react";
import ReactDOM from "react-dom/client";
import ProductCard from "../Product Card/ProductCard";
import { ShimmerFeaturedGallery } from "react-shimmer-effects";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const Products = () => {
    const { products, loading, error } = useAppContext();

    console.log(products);

    if (loading) {
        return (
            <div className="2xl:container py-15 mx-auto w-[100%]">
                <div className="w-[90%] mx-auto grid grid-cols-1 gap-4">
                    <ShimmerFeaturedGallery
                        row={2}
                        col={2}
                        card
                        frameHeight={600}
                    />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="2xl:container py-15 mx-auto w-[100%]">
                <div className="w-[90%] mx-auto text-center">
                    <p className="text-red-600 text-lg">Error: {error}</p>
                </div>
            </div>
        );
    } else {
        return (
            <>
                <section className="py-8 antialiased  md:py-12">
                    <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                        {/* Heading & Filters */}
                        <div className="mb-4 items-end justify-between space-y-4 sm:flex sm:space-y-0 md:mb-8">
                            <div>
                                <nav className="flex" aria-label="Breadcrumb">
                                    <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                                        <li className="inline-flex items-center">
                                            <Link
                                                to="/"
                                                href="#"
                                                className="inline-flex items-center text-sm font-medium"
                                            >
                                                <svg
                                                    className="me-2.5 h-3 w-3"
                                                    aria-hidden="true"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z" />
                                                </svg>
                                                Home
                                            </Link>
                                        </li>
                                        <li>
                                            <div className="flex items-center">
                                                <svg
                                                    className="h-5 w-5 text-gray-400 rtl:rotate-180"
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
                                                        d="m9 5 7 7-7 7"
                                                    />
                                                </svg>
                                                <a
                                                    href="#"
                                                    className="ms-1 text-sm font-medium md:ms-2"
                                                >
                                                    Products
                                                </a>
                                            </div>
                                        </li>
                                        <li aria-current="page">
                                            <div className="flex items-center">
                                                <svg
                                                    className="h-5 w-5 text-gray-400 rtl:rotate-180"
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
                                                        d="m9 5 7 7-7 7"
                                                    />
                                                </svg>
                                            </div>
                                        </li>
                                    </ol>
                                </nav>
                            </div>
                        </div>
                        <div className="2xl:container mx-auto w-[100%]">
                            <div className="w-[90%] mx-auto grid grid-cols-1 gap-4 md:grid-cols-3">
                                {products.map((items) => {
                                    return (
                                        <ProductCard
                                            key={items.id}
                                            data={items}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>
            </>
        );
    }
};

export default Products;
