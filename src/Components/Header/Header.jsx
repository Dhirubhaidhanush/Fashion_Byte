import React from "react";
import ReactDOM from "react-dom/client";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../../context/AppContext";

const Header = () => {
    const [show, setShow] = useState(false);
    const { totalItems, favorites } = useAppContext();

    const toggle = () => {
        setShow(!show);
    };
    return (
        <>
            <section className="bg-blue-950 py-4">
                <div className="2xl:container mx-auto w-[100%]">
                    <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2">
                        {/* logo */}
                        <div className="flex justify-between">
                            <p className="text-[30px] font-[Roboto]  text-white font-[900]">
                                Fashion
                            </p>
                            <div>
                                {/* Menu Toggle Icon */}
                                {show ? (
                                    <svg
                                        onClick={toggle}
                                        className="block md:hidden text-[40px] text-white font-[900]"
                                        viewBox="0 0 21 21"
                                        fill="currentColor"
                                        height="1em"
                                        width="1em"
                                        aria-label="Close menu"
                                    >
                                        <g
                                            fill="none"
                                            fillRule="evenodd"
                                            stroke="currentColor"
                                        >
                                            <path d="M15.5 15.5l-10-10zM15.5 5.5l-10 10" />
                                        </g>
                                    </svg>
                                ) : (
                                    <svg
                                        onClick={toggle}
                                        className="block md:hidden text-[30px] text-white font-[900]"
                                        viewBox="0 0 1024 1024"
                                        fill="currentColor"
                                        height="1em"
                                        width="1em"
                                        aria-label="Open menu"
                                    >
                                        <path d="M904 160H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0 624H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8zm0-312H120c-4.4 0-8 3.6-8 8v64c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-64c0-4.4-3.6-8-8-8z" />
                                    </svg>
                                )}
                            </div>
                        </div>
                        {/* content */}
                        <div className={show ? "block" : "hidden md:block"}>
                            <ul className="flex flex-col justify-center items-center md:flex-row md:justify-end gap-6">
                                <li id="home">
                                    <Link
                                        className="text-[18px] text-white font-[900] font-[Roboto]"
                                        to="/"
                                        onClick={toggle}
                                    >
                                        {/* onClick - TO GET Auto Close Feature */}
                                        Home
                                    </Link>
                                </li>
                                <Link
                                    className="text-[18px] text-white font-[900] font-[Roboto]"
                                    onClick={toggle}
                                >
                                    Help
                                </Link>
                                <Link
                                    to="/favorites"
                                    onClick={toggle}
                                    className="text-[18px] text-white font-[900] font-[Roboto] relative"
                                >
                                    <li id="favorites">Favorites</li>
                                    {favorites.length > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                            {favorites.length}
                                        </span>
                                    )}
                                </Link>
                                <Link
                                    to="/cart"
                                    onClick={toggle}
                                    className="text-[18px] text-white font-[900] font-[Roboto] relative"
                                >
                                    <li id="cart">Cart</li>
                                    {totalItems > 0 && (
                                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                            {totalItems}
                                        </span>
                                    )}
                                </Link>
                                <Link
                                    onClick={toggle}
                                    className="text-[18px] text-white font-[900] font-[Roboto]"
                                >
                                    {" "}
                                    <li id="offer">Offer</li>
                                </Link>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Header;
