import React from "react";
import { useAppContext } from "../../context/AppContext";
import { Link } from "react-router-dom";
import ProductCard from "../Product Card/ProductCard";

const Favorites = () => {
    const { favorites, removeFromFavorites, clearFavorites } = useAppContext();

    if (favorites.length === 0) {
        return (
            <section className="bg-white py-8 antialiased md:py-16">
                <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                    <h2 className="text-[30px] font-[900] font-[Roboto] mb-8">
                        My Favorites
                    </h2>
                    <div className="text-center py-12">
                        <svg
                            className="mx-auto h-24 w-24 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                            />
                        </svg>
                        <h3 className="mt-4 text-lg font-medium text-gray-900">
                            No favorites yet
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Start adding products to your favorites to see them
                            here.
                        </p>
                        <Link
                            to="/Products"
                            className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-800 hover:bg-blue-900"
                        >
                            Browse Products
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <>
            <section className="py-8 antialiased md:py-12">
                <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                    {/* Heading & Filters */}
                    <div className="mb-4 items-end justify-between space-y-4 sm:flex sm:space-y-0 md:mb-8">
                        <div>
                            <nav className="flex" aria-label="Breadcrumb">
                                <ol className="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
                                    <li className="inline-flex items-center">
                                        <Link
                                            to="/"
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
                                            <span className="ms-1 text-sm font-medium md:ms-2 text-gray-500">
                                                Favorites
                                            </span>
                                        </div>
                                    </li>
                                </ol>
                            </nav>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-500">
                                {favorites.length} item
                                {favorites.length !== 1 ? "s" : ""}
                            </span>
                            <button
                                onClick={clearFavorites}
                                className="inline-flex items-center px-3 py-2 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-md hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-red-500"
                            >
                                <svg
                                    className="w-4 h-4 mr-2"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                    />
                                </svg>
                                Clear All
                            </button>
                        </div>
                    </div>
                    <div className="2xl:container mx-auto w-[100%]">
                        <div className="w-[90%] mx-auto grid grid-cols-1 gap-4 md:grid-cols-3">
                            {favorites.map((item) => (
                                <ProductCard key={item.id} data={item} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Favorites;
