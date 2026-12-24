import "../css/Cartitemsdisplay.css";

function Cartitemsdisplay(props) {

    const imageUrl = props.ppicture
        ? props.ppicture.startsWith("http")
            ? props.ppicture
            : `http://127.0.0.1:8000${props.ppicture.startsWith("/") ? "" : "/"}${props.ppicture}`
        : null;

    return (
        <div className="cart-product-card">

            {/* Product image */}
            <div className="cart-product-image">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={props.pname}
                        onError={(e) => {
                            e.currentTarget.style.display = "none";
                        }}
                    />
                ) : (
                    <div className="no-cart-image">
                        🥬
                    </div>
                )}

                <span className="cart-image-badge">
                    FRESH
                </span>
            </div>

            {/* Product information */}
            <div className="cart-product-info">

                <span className="cart-product-label">
                    <span className="fresh-dot"></span>
                    VEGETABLE MENU
                </span>

                <h3>{props.pname}</h3>

                <p className="cart-product-subtitle">
                    Freshness delivered to your home.
                </p>

                <div className="cart-product-details">

                    <div className="cart-detail-box">
                        <span>Quantity</span>
                        <strong>{props.qty}</strong>
                    </div>

                    <div className="cart-detail-box">
                        <span>Item Amount</span>
                        <strong className="cart-item-price">
                            ₹{Number(props.amount || 0).toFixed(2)}
                        </strong>
                    </div>

                </div>

            </div>

            <div className="cart-item-check">
                ✓
            </div>

        </div>
    );
}

export default Cartitemsdisplay;