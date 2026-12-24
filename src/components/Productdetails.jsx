import '../css/Productdetails.css';
import { useNavigate } from 'react-router-dom';

function Productdetails(props) {
    const navigate = useNavigate();

    const openProduct = () => {
        navigate(`/Display/${props.pno}`);
    };

    const imageUrl = props.ppicture
        ? props.ppicture.startsWith('http')
            ? props.ppicture
            : `http://127.0.0.1:8000/${props.ppicture.replace(/^\/+/, '')}`
        : '';

    return (
        <div className="productpage">

            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt={props.pname}
                    onClick={openProduct}
                    onError={(e) => {
                        console.log('Image loading failed:', imageUrl);
                    }}
                />
            ) : (
                <p>No Image Available</p>
            )}

            <h3>{props.pname}</h3>

            <p>₹{props.pprice}</p>

            <button type="button" onClick={openProduct}>
                View Details
            </button>

        </div>
    );
}

export default Productdetails;