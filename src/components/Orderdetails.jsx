
import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "../css/Orderdetails.css";

function Orderdetails() {

    const navigate = useNavigate();

    const [item, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch orders from Django backend
    const getOrders = async () => {

        setLoading(true);
        setError("");

        try {

            const order_url = "http://127.0.0.1:8000/orders/order/";

            const token = localStorage.getItem("token");

            if (!token) {
                setError("Please login to view your orders.");
                navigate("/login");
                return;
            }

            const resp = await axios.get(order_url, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log("Order Response:", resp.data);

            const orderData = Array.isArray(resp.data)
                ? resp.data
                : resp.data.results || [];

            setData(orderData);

        } catch (err) {

            console.log(err.response?.data || err);

            if (err.response?.status === 401) {
                setError("Your session has expired. Please login again.");
            } else {
                setError(
                    err.response?.data?.detail ||
                    "Unable to load orders. Please try again."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getOrders();
    }, []);

    // Group products by order
    const groupedorders = item.reduce((acc, obj) => {

        const orderid = obj.order;

        if (!acc[orderid]) {
            acc[orderid] = [];
        }

        acc[orderid].push(obj);

        return acc;

    }, {});

    // Calculate order total
    const getOrderTotal = (products) => {

        return products.reduce((total, obj) => {
            return total + Number(obj.amount || 0);
        }, 0);

    };

    // Calculate total quantity
    const totalProducts = item.reduce((total, obj) => {
        return total + Number(obj.quantity || 0);
    }, 0);

    // Total purchase
    const totalPurchase = item.reduce((total, obj) => {
        return total + Number(obj.amount || 0);
    }, 0);

    // Format date
    const formatDate = (date) => {

        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    };

    // Product image URL
    const getImageUrl = (picture) => {

        if (!picture) return null;

        if (picture.startsWith("http")) {
            return picture;
        }

        return `http://127.0.0.1:8000${picture.startsWith("/") ? "" : "/"}${picture}`;

    };

    return (

        <div className="orders-page">

            {/* Header */}
            <div className="orders-header">

                <div>
                    <span className="orders-subtitle">
                        E-COMMERCE STORE
                    </span>

                    <h1>My Orders 📦</h1>

                    <p>
                        Track your purchases and view your shopping history.
                    </p>
                </div>

                <button
                    className="orders-refresh"
                    onClick={getOrders}
                    disabled={loading}
                >
                    ↻ {loading ? "Loading..." : "Refresh Orders"}
                </button>

            </div>

            {/* Loading */}
            {loading ? (

                <div className="orders-loading">

                    <div className="orders-spinner"></div>

                    <h3>Loading your orders...</h3>

                    <p>Please wait while we fetch your purchases.</p>

                </div>

            ) : error ? (

                <div className="orders-error">

                    <h2>Unable to Load Orders</h2>

                    <p>{error}</p>

                    <button onClick={getOrders}>
                        Try Again
                    </button>

                </div>

            ) : Object.keys(groupedorders).length === 0 ? (

                /* Empty Orders */
                <div className="no-orders">

                    <div className="no-orders-icon">
                        🛍️
                    </div>

                    <h2>No Orders Yet!</h2>

                    <p>
                        You haven't purchased anything yet.
                        Explore our products and place your first order.
                    </p>

                    <button onClick={() => navigate("/view")}>
                        Start Shopping →
                    </button>

                </div>

            ) : (

                <>

                    {/* Order Overview */}
                    <div className="orders-overview">

                        <div className="overview-card">
                            <span>📦</span>

                            <div>
                                <p>Total Orders</p>
                                <h2>
                                    {Object.keys(groupedorders).length}
                                </h2>
                            </div>
                        </div>

                        <div className="overview-card">
                            <span>🛒</span>

                            <div>
                                <p>Total Items</p>
                                <h2>{totalProducts}</h2>
                            </div>
                        </div>

                        <div className="overview-card">
                            <span>💰</span>

                            <div>
                                <p>Total Purchase</p>
                                <h2>₹{totalPurchase.toFixed(2)}</h2>
                            </div>
                        </div>

                    </div>

                    {/* Orders List */}
                    <div className="orders-list">

                        {Object.keys(groupedorders).map((orderid) => {

                            const products = groupedorders[orderid];

                            const firstOrder = products[0];

                            return (

                                <div className="order-card" key={orderid}>

                                    {/* Order Header */}
                                    <div className="order-card-header">

                                        <div>

                                            <span className="order-label">
                                                ORDER ID
                                            </span>

                                            <h2>#{orderid}</h2>

                                            <p className="order-date">
                                                Ordered on: {
                                                    formatDate(
                                                        firstOrder.create_at ||
                                                        firstOrder.created_at ||
                                                        firstOrder.order_date
                                                    )
                                                }
                                            </p>

                                        </div>

                                        <span className="order-status">
                                            ✓ Order Placed
                                        </span>

                                    </div>

                                    {/* Product Details */}
                                    <div className="ordered-products">

                                        {products.map((obj, index) => {

                                            const product = obj.product || {};

                                            const imageUrl = getImageUrl(
                                                product.picture || product.image
                                            );

                                            const quantity = Number(obj.quantity || 0);

                                            const amount = Number(obj.amount || 0);

                                            return (

                                                <div
                                                    className="ordered-product"
                                                    key={obj.id || index}
                                                >

                                                    {/* Image */}
                                                    <div className="ordered-product-image">

                                                        {imageUrl ? (

                                                            <img
                                                                src={imageUrl}
                                                                alt={product.prdname || "Product"}
                                                                onError={(e) => {
                                                                    e.target.style.display = "none";
                                                                }}
                                                            />

                                                        ) : (

                                                            <span>🛍️</span>

                                                        )}

                                                    </div>

                                                    {/* Product Information */}
                                                    <div className="ordered-product-info">

                                                        <h3>
                                                            {product.prdname || product.name || "Product"}
                                                        </h3>

                                                        <p>
                                                            Product ID: {
                                                                product.prdno ||
                                                                product.id ||
                                                                "N/A"
                                                            }
                                                        </p>

                                                        <p>
                                                            Quantity: <strong>{quantity}</strong>
                                                        </p>

                                                        <p>
                                                            Unit Price: ₹{
                                                                quantity > 0
                                                                    ? (amount / quantity).toFixed(2)
                                                                    : "0.00"
                                                            }
                                                        </p>

                                                    </div>

                                                    {/* Price */}
                                                    <div className="ordered-product-price">

                                                        <span>Subtotal</span>

                                                        <strong>
                                                            ₹{amount.toFixed(2)}
                                                        </strong>

                                                    </div>

                                                </div>

                                            );

                                        })}

                                    </div>

                                    {/* Order Footer */}
                                    <div className="order-card-footer">

                                        <div>
                                            <span>Total Products</span>

                                            <strong>
                                                {products.length}
                                            </strong>
                                        </div>

                                        <div>
                                            <span>Total Quantity</span>

                                            <strong>
                                                {products.reduce(
                                                    (total, obj) =>
                                                        total + Number(obj.quantity || 0),
                                                    0
                                                )}
                                            </strong>
                                        </div>

                                        <div className="order-total">

                                            <span>Order Total</span>

                                            <strong>
                                                ₹{getOrderTotal(products).toFixed(2)}
                                            </strong>

                                        </div>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                    {/* Bottom */}
                    <div className="orders-bottom">

                        <button onClick={() => navigate("/view")}>
                            ← Continue Shopping
                        </button>

                    </div>

                </>

            )}

        </div>

    );

}

export default Orderdetails;
