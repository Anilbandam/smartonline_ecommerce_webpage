import axios from "axios";
import {
    useEffect,
    useRef,
    useState,
    useContext
} from "react";

import { useNavigate } from "react-router-dom";
import Cartitemsdisplay from "./Cartitemsdisplay";
import { change } from "../context/AuthContext";
import "../css/Cartdetails.css";

function Cartdetails() {
    const navigate = useNavigate();

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [checkoutLoading, setCheckoutLoading] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const { setCount } = useContext(change);
    const cartnumref = useRef(null);

    const cart_url = "http://127.0.0.1:8000/Cart/Cart/";

    // Fetch cart items
    const getCartItems = async () => {
        setLoading(true);
        setError("");

        try {
            const token = localStorage.getItem("token");

            const resp = await axios.get(cart_url, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const cartData = Array.isArray(resp.data)
                ? resp.data
                : resp.data.results || [];

            setData(cartData);
            setCount(cartData.length);

            cartnumref.current =
                cartData.length > 0 ? cartData[0].cart : null;

        } catch (err) {
            console.log(err);
            setError(
                err.response?.data?.detail ||
                "Unable to load your cart. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getCartItems();
    }, []);

    // Calculate total amount
    const totalAmount = data.reduce((total, item) => {
        return total + Number(item.amount || 0);
    }, 0);

    // Calculate total quantity
    const totalQuantity = data.reduce((total, item) => {
        return total + Number(item.quantity || 0);
    }, 0);

    // Checkout
    const makeorder = async () => {
        if (data.length === 0 || !cartnumref.current) {
            setMessage("Your cart is empty.");
            return;
        }

        if (!window.confirm("Are you sure you want to place this order?")) {
            return;
        }

        setCheckoutLoading(true);
        setMessage("");
        setError("");

        try {
            const order_url = "http://127.0.0.1:8000/orders/order/";

            const resp = await axios.post(
                order_url,
                {
                    cartnum: cartnumref.current
                },
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            console.log(resp.data);
            navigate("/order");

        } catch (err) {
            console.log(err);

            setError(
                err.response?.data?.detail ||
                "Unable to place your order. Please try again."
            );
        } finally {
            setCheckoutLoading(false);
        }
    };

    return (
        <div className="cart-page">

            {/* Animated heading */}
            <div className="cart-hero">
                <div className="cart-hero-content">
                    <span className="cart-small-title">
                        FRESHNESS AT YOUR DOORSTEP
                    </span>

                    <h1>
                        My Shopping <span>Cart</span> 🛒
                    </h1>

                    <p>
                        Your favourite fresh products are just one step away.
                    </p>

                    <div className="cart-hero-stats">
                        <div>
                            <strong>{data.length}</strong>
                            <span>Products</span>
                        </div>

                        <div>
                            <strong>{totalQuantity}</strong>
                            <span>Total Items</span>
                        </div>

                        <div>
                            <strong>₹{totalAmount.toFixed(0)}</strong>
                            <span>Cart Value</span>
                        </div>
                    </div>
                </div>

                <div className="cart-hero-decoration">🥬</div>
                <div className="cart-hero-decoration second">🥕</div>

                <button
                    className="cart-refresh"
                    onClick={getCartItems}
                    disabled={loading}
                >
                    <span className={loading ? "refresh-spin" : ""}>↻</span>
                    {loading ? "Loading..." : "Refresh Cart"}
                </button>
            </div>

            {/* Messages */}
            {error && (
                <div className="cart-alert cart-error">
                    ⚠️ {error}
                </div>
            )}

            {message && (
                <div className="cart-alert cart-message">
                    ✓ {message}
                </div>
            )}

            {/* Loading */}
            {loading ? (
                <div className="cart-loading">
                    <div className="cart-spinner"></div>
                    <h3>Preparing your shopping cart...</h3>
                    <p>Fetching your fresh products.</p>
                </div>
            ) : data.length === 0 ? (

                /* Empty cart */
                <div className="empty-cart">
                    <div className="empty-cart-icon">🛍️</div>

                    <h2>Your cart is waiting!</h2>

                    <p>
                        You haven't added any products yet.
                        Explore our fresh collection and add your favourites.
                    </p>

                    <button onClick={() => navigate("/view")}>
                        Explore Products →
                    </button>
                </div>

            ) : (

                /* Cart content */
                <div className="cart-layout">

                    {/* Product list */}
                    <div className="cart-products">

                        <div className="cart-products-heading">
                            <div>
                                <span className="cart-section-label">
                                    YOUR SELECTION
                                </span>
                                <h2>Shopping Items</h2>
                            </div>

                            <span className="cart-product-count">
                                {data.length} Products
                            </span>
                        </div>

                        <div className="cart-items-list">
                            {data.map((item, index) => (
                                <Cartitemsdisplay
                                    key={item.id || index}
                                    pname={item.product?.prdname || "Product"}
                                    qty={item.quantity}
                                    ppicture={
                                        item.product?.picture ||
                                        item.product?.images ||
                                        item.product?.image
                                    }
                                    amount={item.amount}
                                />
                            ))}
                        </div>

                        <button
                            className="continue-shopping"
                            onClick={() => navigate("/view")}
                        >
                            <span>←</span> Continue Shopping
                        </button>

                    </div>

                    {/* Order summary */}
                    <div className="cart-summary">

                        <div className="summary-top">
                            <span className="summary-icon">🧾</span>
                            <div>
                                <span className="cart-section-label">
                                    PAYMENT DETAILS
                                </span>
                                <h2>Order Summary</h2>
                            </div>
                        </div>

                        <div className="summary-row">
                            <span>Products</span>
                            <strong>{data.length}</strong>
                        </div>

                        <div className="summary-row">
                            <span>Total Quantity</span>
                            <strong>{totalQuantity}</strong>
                        </div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <strong>₹{totalAmount.toFixed(2)}</strong>
                        </div>

                        <div className="summary-row">
                            <span>Delivery Charges</span>
                            <strong className="free-delivery">
                                FREE
                            </strong>
                        </div>

                        <div className="summary-divider"></div>

                        <div className="summary-total">
                            <span>Total Amount</span>
                            <strong>₹{totalAmount.toFixed(2)}</strong>
                        </div>

                        <p className="summary-note">
                            🎉 Enjoy free delivery on your order!
                        </p>

                        <button
                            className="checkout-button"
                            onClick={makeorder}
                            disabled={checkoutLoading || data.length === 0}
                        >
                            {checkoutLoading
                                ? "Processing Order..."
                                : "Proceed to Checkout →"}
                        </button>

                        <div className="secure-checkout">
                            <span>🔒</span>
                            Secure checkout
                        </div>

                        <div className="cart-benefits">
                            <div>🌱 Fresh Products</div>
                            <div>🚚 Free Delivery</div>
                            <div>💚 Quality Guaranteed</div>
                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}

export default Cartdetails;