import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { useAppContext } from "../../context/AppContext";
import { Link } from "react-router-dom";

const Cart = () => {
    const { cart, totalPrice, removeFromCart, updateCartQuantity, clearCart } =
        useAppContext();
    const [showConfirmDialog, setShowConfirmDialog] = useState(false);
    const [itemToRemove, setItemToRemove] = useState(null);

    const handleQuantityDecrease = (item) => {
        if (item.quantity === 1) {
            // Show confirmation dialog
            setItemToRemove(item);
            setShowConfirmDialog(true);
        } else {
            // Decrease quantity normally
            updateCartQuantity(item.id, item.quantity - 1);
        }
    };

    const handleConfirmRemove = () => {
        if (itemToRemove) {
            removeFromCart(itemToRemove.id);
        }
        setShowConfirmDialog(false);
        setItemToRemove(null);
    };

    const handleCancelRemove = () => {
        setShowConfirmDialog(false);
        setItemToRemove(null);
    };

    if (cart.length === 0) {
        return (
            <section className="bg-white py-8 antialiased md:py-16">
                <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                    <h2 className="text-[30px] font-[900] font-[Roboto] mb-8">
                        Shopping Cart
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
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                            />
                        </svg>
                        <h3 className="mt-4 text-lg font-medium text-gray-900">
                            Your cart is empty
                        </h3>
                        <p className="mt-2 text-gray-500">
                            Start shopping to add items to your cart.
                        </p>
                        <Link
                            to="/Products"
                            className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-800 hover:bg-blue-900"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <>
            <section className="bg-white py-8 antialiased md:py-16">
                <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
                    <h2 className="text-[30px] font-[900] font-[Roboto]">
                        Shopping Cart (
                        {cart.reduce((total, item) => total + item.quantity, 0)}{" "}
                        items)
                    </h2>
                    <div className="mt-6 sm:mt-8 md:gap-6 lg:flex lg:items-start xl:gap-8">
                        <div className="mx-auto w-full flex-none lg:max-w-2xl xl:max-w-4xl">
                            <div className="space-y-6">
                                {cart.map((item) => (
                                    <div
                                        key={item.id}
                                        className="rounded-lg border border-gray-200 bg-white p-4 shadow-lg md:p-6"
                                    >
                                        <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0">
                                            <Link
                                                to={`/products/${item.id}`}
                                                className="shrink-0 md:order-1"
                                            >
                                                <img
                                                    className="h-40 w-40 dark:hidden"
                                                    src={item.image}
                                                    alt={item.title}
                                                />
                                                <img
                                                    className="hidden h-40 w-40 dark:block"
                                                    src={item.image}
                                                    alt={item.title}
                                                />
                                            </Link>
                                            <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md">
                                                <Link
                                                    to={`/products/${item.id}`}
                                                    className="text-base font-medium text-gray-900 hover:underline"
                                                >
                                                    {item.title}
                                                </Link>
                                                <div className="flex items-center gap-4">
                                                    <span className="text-sm text-gray-500">
                                                        Price: $
                                                        {item.price.toFixed(2)}
                                                    </span>
                                                    <span className="text-sm font-medium text-blue-600">
                                                        Quantity:{" "}
                                                        {item.quantity}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <button
                                                        type="button"
                                                        className="inline-flex items-center text-sm font-medium text-red-600 hover:underline dark:text-red-500"
                                                        onClick={() =>
                                                            removeFromCart(
                                                                item.id
                                                            )
                                                        }
                                                    >
                                                        <svg
                                                            className="me-1.5 h-5 w-5"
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
                                                                d="M6 18 17.94 6M18 18 6.06 6"
                                                            />
                                                        </svg>
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="flex items-center justify-between md:order-3 md:justify-end">
                                                <div className="flex flex-col items-center space-y-2">
                                                    <label
                                                        htmlFor={`counter-input-${item.id}`}
                                                        className="text-sm font-medium text-gray-700"
                                                    >
                                                        Quantity
                                                    </label>
                                                    <div className="flex items-center border border-gray-300 rounded-lg">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleQuantityDecrease(
                                                                    item
                                                                )
                                                            }
                                                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-l-md border-r border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600"
                                                        >
                                                            <svg
                                                                className="h-3 w-3 text-gray-900 dark:text-white"
                                                                aria-hidden="true"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                fill="none"
                                                                viewBox="0 0 18 2"
                                                            >
                                                                <path
                                                                    stroke="currentColor"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    strokeWidth={
                                                                        2
                                                                    }
                                                                    d="M1 1h16"
                                                                />
                                                            </svg>
                                                        </button>
                                                        <input
                                                            type="text"
                                                            id={`counter-input-${item.id}`}
                                                            className="w-12 shrink-0 border-0 bg-transparent text-center text-sm font-medium text-gray-900 focus:outline-none focus:ring-0"
                                                            value={
                                                                item.quantity
                                                            }
                                                            readOnly
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                updateCartQuantity(
                                                                    item.id,
                                                                    item.quantity +
                                                                    1
                                                                )
                                                            }
                                                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-r-md border-l border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:hover:bg-gray-600"
                                                        >
                                                            <svg
                                                                className="h-3 w-3 text-gray-900 dark:text-white"
                                                                aria-hidden="true"
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                fill="none"
                                                                viewBox="0 0 18 18"
                                                            >
                                                                <path
                                                                    stroke="currentColor"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    strokeWidth={
                                                                        2
                                                                    }
                                                                    d="M9 1v16M1 9h16"
                                                                />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="text-end md:order-4 md:w-32">
                                                    <p className="text-base font-bold text-gray-900">
                                                        $
                                                        {(
                                                            item.price *
                                                            item.quantity
                                                        ).toFixed(2)}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        ${item.price.toFixed(2)}{" "}
                                                        each
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="mx-auto mt-6 max-w-4xl flex-1 space-y-6 lg:mt-0 lg:w-full">
                            <div className="space-y-4 rounded-lg border border-gray-200 bg-white p-4 shadow-lg sm:p-6">
                                <p className="text-xl font-semibold text-gray-900">
                                    Order summary
                                </p>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <dl className="flex items-center justify-between gap-4">
                                            <dt className="text-base font-normal text-gray-500 dark:text-gray-400">
                                                Subtotal (
                                                {cart.reduce(
                                                    (total, item) =>
                                                        total + item.quantity,
                                                    0
                                                )}{" "}
                                                items)
                                            </dt>
                                            <dd className="text-base font-medium text-gray-900">
                                                ${totalPrice.toFixed(2)}
                                            </dd>
                                        </dl>
                                        <dl className="flex items-center justify-between gap-4">
                                            <dt className="text-base font-normal text-gray-500 dark:text-gray-400">
                                                Shipping
                                            </dt>
                                            <dd className="text-base font-medium text-gray-900">
                                                $0.00
                                            </dd>
                                        </dl>
                                        <dl className="flex items-center justify-between gap-4">
                                            <dt className="text-base font-normal text-gray-500 dark:text-gray-400">
                                                Tax
                                            </dt>
                                            <dd className="text-base font-medium text-gray-900">
                                                ${(totalPrice * 0.1).toFixed(2)}
                                            </dd>
                                        </dl>
                                    </div>
                                    <dl className="flex items-center justify-between gap-4 border-t border-gray-200 pt-2 dark:border-gray-700">
                                        <dt className="text-base font-bold text-gray-900">
                                            Total
                                        </dt>
                                        <dd className="text-base font-bold text-gray-900">
                                            ${(totalPrice * 1.1).toFixed(2)}
                                        </dd>
                                    </dl>
                                </div>
                                <button className="flex w-full items-center justify-center bg-blue-800 rounded-lg bg-primary-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-primary-800 focus:outline-none focus:ring-4 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">
                                    Proceed to Checkout
                                </button>
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                                        or
                                    </span>
                                    <Link
                                        to="/Products"
                                        className="inline-flex items-center gap-2 text-sm font-medium text-primary-700 underline hover:no-underline dark:text-primary-500"
                                    >
                                        Continue Shopping
                                        <svg
                                            className="h-5 w-5"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 12H5m14 0-4 4m4-4-4-4"
                                            />
                                        </svg>
                                    </Link>
                                </div>
                                <button
                                    onClick={clearCart}
                                    className="flex w-full items-center justify-center bg-red-600 rounded-lg px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-300"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Confirmation Dialog */}
            {showConfirmDialog && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                            Remove Item
                        </h3>
                        <p className="text-sm text-gray-500 mb-6">
                            Are you sure to delete the item from cart?
                        </p>
                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={handleCancelRemove}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleConfirmRemove}
                                className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                            >
                                OK
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Cart;
