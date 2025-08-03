import React, { createContext, useContext, useReducer, useEffect } from "react";

// Initial state
const initialState = {
    products: [],
    cart: [],
    favorites: [],
    loading: false,
    error: null,
    totalItems: 0,
    totalPrice: 0,
};

// Action types
const ACTIONS = {
    SET_LOADING: "SET_LOADING",
    SET_ERROR: "SET_ERROR",
    SET_PRODUCTS: "SET_PRODUCTS",
    ADD_TO_CART: "ADD_TO_CART",
    REMOVE_FROM_CART: "REMOVE_FROM_CART",
    UPDATE_CART_QUANTITY: "UPDATE_CART_QUANTITY",
    CLEAR_CART: "CLEAR_CART",
    ADD_TO_FAVORITES: "ADD_TO_FAVORITES",
    REMOVE_FROM_FAVORITES: "REMOVE_FROM_FAVORITES",
    CLEAR_FAVORITES: "CLEAR_FAVORITES",
    CALCULATE_TOTALS: "CALCULATE_TOTALS",
};

// Reducer function
const appReducer = (state, action) => {
    switch (action.type) {
        case ACTIONS.SET_LOADING:
            return { ...state, loading: action.payload };

        case ACTIONS.SET_ERROR:
            return { ...state, error: action.payload, loading: false };

        case ACTIONS.SET_PRODUCTS:
            return { ...state, products: action.payload, loading: false };

        case ACTIONS.ADD_TO_CART:
            const existingCartItem = state.cart.find(
                (item) => item.id === action.payload.id
            );
            if (existingCartItem) {
                const updatedCart = state.cart.map((item) =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
                return { ...state, cart: updatedCart };
            } else {
                return {
                    ...state,
                    cart: [...state.cart, { ...action.payload, quantity: 1 }],
                };
            }

        case ACTIONS.REMOVE_FROM_CART:
            return {
                ...state,
                cart: state.cart.filter((item) => item.id !== action.payload),
            };

        case ACTIONS.UPDATE_CART_QUANTITY:
            const updatedCart = state.cart.map((item) =>
                item.id === action.payload.id
                    ? {
                          ...item,
                          quantity: Math.max(0, action.payload.quantity),
                      }
                    : item
            );
            return { ...state, cart: updatedCart };

        case ACTIONS.CLEAR_CART:
            return { ...state, cart: [] };

        case ACTIONS.ADD_TO_FAVORITES:
            const isAlreadyFavorite = state.favorites.find(
                (item) => item.id === action.payload.id
            );
            if (!isAlreadyFavorite) {
                return {
                    ...state,
                    favorites: [...state.favorites, action.payload],
                };
            }
            return state;

        case ACTIONS.REMOVE_FROM_FAVORITES:
            return {
                ...state,
                favorites: state.favorites.filter(
                    (item) => item.id !== action.payload
                ),
            };

        case ACTIONS.CLEAR_FAVORITES:
            return { ...state, favorites: [] };

        case ACTIONS.CALCULATE_TOTALS:
            const totalItems = state.cart.reduce(
                (total, item) => total + item.quantity,
                0
            );
            const totalPrice = state.cart.reduce(
                (total, item) => total + item.price * item.quantity,
                0
            );
            return { ...state, totalItems, totalPrice };

        default:
            return state;
    }
};

// Create context
const AppContext = createContext();

// Custom hook to use the context
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("useAppContext must be used within an AppProvider");
    }
    return context;
};

// Provider component
export const AppProvider = ({ children }) => {
    const [state, dispatch] = useReducer(appReducer, initialState);

    // Fetch products from API
    const fetchProducts = async () => {
        try {
            dispatch({ type: ACTIONS.SET_LOADING, payload: true });
            const response = await fetch("https://fakestoreapi.com/products");
            if (!response.ok) {
                throw new Error("Failed to fetch products");
            }
            const products = await response.json();
            dispatch({ type: ACTIONS.SET_PRODUCTS, payload: products });
        } catch (error) {
            dispatch({ type: ACTIONS.SET_ERROR, payload: error.message });
        }
    };

    // Cart functions
    const addToCart = (product) => {
        dispatch({ type: ACTIONS.ADD_TO_CART, payload: product });
    };

    const removeFromCart = (productId) => {
        dispatch({ type: ACTIONS.REMOVE_FROM_CART, payload: productId });
    };

    const updateCartQuantity = (productId, quantity) => {
        dispatch({
            type: ACTIONS.UPDATE_CART_QUANTITY,
            payload: { id: productId, quantity },
        });
    };

    const clearCart = () => {
        dispatch({ type: ACTIONS.CLEAR_CART });
    };

    // Favorites functions
    const addToFavorites = (product) => {
        dispatch({ type: ACTIONS.ADD_TO_FAVORITES, payload: product });
    };

    const removeFromFavorites = (productId) => {
        dispatch({ type: ACTIONS.REMOVE_FROM_FAVORITES, payload: productId });
    };

    const clearFavorites = () => {
        dispatch({ type: ACTIONS.CLEAR_FAVORITES });
    };

    const isFavorite = (productId) => {
        return state.favorites.some((item) => item.id === productId);
    };

    const isInCart = (productId) => {
        return state.cart.some((item) => item.id === productId);
    };

    // Calculate totals whenever cart changes
    useEffect(() => {
        dispatch({ type: ACTIONS.CALCULATE_TOTALS });
    }, [state.cart]);

    // Fetch products on component mount
    useEffect(() => {
        fetchProducts();
    }, []);

    // Load data from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem("cart");
        const savedFavorites = localStorage.getItem("favorites");

        if (savedCart) {
            try {
                const cart = JSON.parse(savedCart);
                // Set the entire cart at once instead of adding items one by one
                cart.forEach((item) => {
                    if (
                        !state.cart.find((cartItem) => cartItem.id === item.id)
                    ) {
                        dispatch({ type: ACTIONS.ADD_TO_CART, payload: item });
                    }
                });
            } catch (error) {
                console.error("Error loading cart from localStorage:", error);
            }
        }

        if (savedFavorites) {
            try {
                const favorites = JSON.parse(savedFavorites);
                // Set the entire favorites at once instead of adding items one by one
                favorites.forEach((item) => {
                    if (
                        !state.favorites.find(
                            (favItem) => favItem.id === item.id
                        )
                    ) {
                        dispatch({
                            type: ACTIONS.ADD_TO_FAVORITES,
                            payload: item,
                        });
                    }
                });
            } catch (error) {
                console.error(
                    "Error loading favorites from localStorage:",
                    error
                );
            }
        }
    }, []);

    // Save cart and favorites to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(state.cart));
    }, [state.cart]);

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(state.favorites));
    }, [state.favorites]);

    const value = {
        // State
        products: state.products,
        cart: state.cart,
        favorites: state.favorites,
        loading: state.loading,
        error: state.error,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice,

        // Actions
        fetchProducts,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        addToFavorites,
        removeFromFavorites,
        clearFavorites,
        isFavorite,
        isInCart,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
