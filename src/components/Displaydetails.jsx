
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

import '../css/Displaydetails.css';

function Displaydetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [data, setData] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [adding, setAdding] = useState(false);

    const token = localStorage.getItem('token');

    const productUrl =
        `http://127.0.0.1:8000/products/product/${id}/`;

    useEffect(() => {

        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError('');

                const response = await axios.get(productUrl, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                console.log('Selected Product:', response.data);

                setData(response.data);

            } catch (err) {
                console.log('Product details error:', err);
                setError('Unable to load product details.');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();

    }, [id]);

    const image = data?.picture || data?.images;

    const imageUrl = image
        ? image.startsWith('http')
            ? image
            : `http://127.0.0.1:8000/${image.replace(/^\/+/, '')}`
        : '';

    const totalPrice = Number(data?.price || 0) * quantity;

    const addToCart = async () => {

        try {

            setAdding(true);

            const formData = new FormData();

            formData.append('prdnum', id);
            formData.append('quantity', quantity);
            formData.append('sgst', 10);
            formData.append('cgst', 10);

            const response = await axios.post(
                'http://127.0.0.1:8000/Cart/Cart/',
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log('Cart response:', response.data);

            alert('Product added to cart successfully!');

            navigate('/cart');

        } catch (err) {

            console.log('Add to cart error:', err);

            alert(
                err.response?.data
                    ? JSON.stringify(err.response.data)
                    : 'Unable to add product to cart.'
            );

        } finally {
            setAdding(false);
        }
    };

    if (loading) {
        return (
            <div className="product-loading">
                <div className="loading-spinner"></div>
                <h2>Loading product details...</h2>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="product-error">
                <h2>{error || 'Product not found'}</h2>

                <button onClick={() => navigate('/view')}>
                    Back to Products
                </button>
            </div>
        );
    }

    return (

        <div className="display-details">

            {/* Top Navigation */}

            <div className="details-topbar">

                <button
                    className="back-products"
                    onClick={() => navigate('/view')}
                >
                    ← Back to Products
                </button>

                <span className="details-brand">
                    🛍️ ShopEase
                </span>

            </div>

            {/* Product Details */}

            <div className="product-details-container">

                {/* Product Image */}

                <div className="product-details-image">

                    <span className="fresh-badge">
                        ✨ Featured Product
                    </span>

                    {imageUrl ? (

                        <img
                            src={imageUrl}
                            alt={data.prdname}
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }}
                        />

                    ) : (

                        <div className="no-product-image">
                            🛍️
                            <p>No Image Available</p>
                        </div>

                    )}

                    <div className="image-caption">
                        Discover products you'll love
                    </div>

                </div>

                {/* Product Information */}

                <div className="product-details-content">

                    <p className="product-category">
                        ONLINE STORE / PRODUCTS
                    </p>

                    <h1>{data.prdname}</h1>

                    <div className="product-rating">
                        <span>★★★★★</span>
                        <small>Quality Product</small>
                    </div>

                    <div className="product-price">
                        <span>₹{data.price}</span>
                        <small> / per item</small>
                    </div>

                    <p className="product-description">
                        Discover quality products at great prices.
                        Add your favourite items to your cart and enjoy
                        a simple and convenient online shopping experience.
                    </p>

                    <div className="stock-status">
                        <span className="stock-dot"></span>
                        Available for shopping
                    </div>

                    <div className="details-divider"></div>

                    {/* Product ID */}

                    <p className="product-id">
                        Product ID: <strong>{data.prdno}</strong>
                    </p>

                    {/* Quantity */}

                    <h3 className="quantity-heading">
                        Select Quantity
                    </h3>

                    <div className="quantity-section">

                        <button
                            onClick={() =>
                                setQuantity(prev => Math.max(1, prev - 1))
                            }
                            disabled={quantity <= 1}
                        >
                            −
                        </button>

                        <span>{quantity}</span>

                        <button
                            onClick={() =>
                                setQuantity(prev => Math.min(10, prev + 1))
                            }
                            disabled={quantity >= 10}
                        >
                            +
                        </button>

                    </div>

                    <p className="quantity-note">
                        Select up to 10 items.
                    </p>

                    {/* Total Price */}

                    <div className="total-price">

                        <span>Total Price</span>

                        <strong>
                            ₹{totalPrice.toFixed(2)}
                        </strong>

                    </div>

                    {/* Buttons */}

                    <button
                        className="add-cart-button"
                        onClick={addToCart}
                        disabled={adding}
                    >
                        {adding ? 'Adding Product...' : '🛒 Add To Cart'}
                    </button>

                    <button
                        className="continue-shopping"
                        onClick={() => navigate('/view')}
                    >
                        Continue Shopping →
                    </button>

                </div>

            </div>

            {/* Shopping Benefits */}

            <div className="product-benefits">

                <div className="benefit-card">

                    <span>🚚</span>

                    <div>
                        <h3>Fast Delivery</h3>
                        <p>Convenient delivery to your doorstep.</p>
                    </div>

                </div>

                <div className="benefit-card">

                    <span>🔒</span>

                    <div>
                        <h3>Secure Shopping</h3>
                        <p>Shop with confidence and security.</p>
                    </div>

                </div>

                <div className="benefit-card">

                    <span>↩️</span>

                    <div>
                        <h3>Easy Returns</h3>
                        <p>Simple and convenient return experience.</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Displaydetails;
