
import axios from 'axios';
import '../css/Create.css';
import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Create() {

    let prdnameref = useRef();
    let priceref = useRef();
    let stockref = useRef();
    let categoryref = useRef();
    let pictureref = useRef();

    let navigate = useNavigate();

    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Image preview
    const handleImage = (e) => {

        let file = e.target.files[0];

        if (!file) {
            setPreview(null);
            return;
        }

        if (!file.type.startsWith('image/')) {
            setError('Please select a valid image.');
            e.target.value = '';
            setPreview(null);
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError('Image size should be below 5 MB.');
            e.target.value = '';
            setPreview(null);
            return;
        }

        setError('');
        setPreview(URL.createObjectURL(file));
    };

    // Clear preview URL
    useEffect(() => {
        return () => {
            if (preview) {
                URL.revokeObjectURL(preview);
            }
        };
    }, [preview]);

    // Submit product
    const postdata = async (e) => {

        e.preventDefault();
        setError('');

        let prdname = prdnameref.current.value.trim();
        let price = priceref.current.value;
        let stock = stockref.current.value;
        let category = categoryref.current.value;
        let picture = pictureref.current.files[0];

        // Validation
        if (!prdname || !price || !stock || !category || !picture) {
            setError('Please fill all fields and select a product image.');
            return;
        }

        if (Number(price) <= 0 || !Number.isFinite(Number(price))) {
            setError('Please enter a valid product price.');
            return;
        }

        if (!Number.isInteger(Number(stock)) || Number(stock) < 0) {
            setError('Please enter a valid product quantity.');
            return;
        }

        let Product = new FormData();

        // prdno is omitted because it is normally auto-generated
        Product.append('prdname', prdname);
        Product.append('price', price);
        Product.append('stock', stock);
        Product.append('category', category);
        Product.append('picture', picture);

        let prd_url = 'http://127.0.0.1:8000/products/product/';

        try {

            setLoading(true);

            let resp = await axios.post(
                prd_url,
                Product,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                }
            );

            console.log(resp.data);

            alert('Product added successfully!');
            navigate('/view');

        }
        catch (err) {

            console.log(err.response?.data || err);

            if (err.response?.data) {
                setError(JSON.stringify(err.response.data));
            }
            else {
                setError('Something went wrong. Please try again.');
            }

        }
        finally {
            setLoading(false);
        }
    };

    return (

        <div className="maincreate">

            <h2 className="head">Add New Product</h2>

            <p className="create-description">
                Enter your product details to add it to your online store.
            </p>

            <form className="fristcreate" onSubmit={postdata}>

                <label>Product Name</label>

                <input
                    type="text"
                    ref={prdnameref}
                    placeholder="Enter Product Name"
                />

                <label>Product Price (₹)</label>

                <input
                    type="number"
                    ref={priceref}
                    placeholder="Enter Product Price"
                    min="0.01"
                    step="0.01"
                />

                <label>Product Quantity</label>

                <input
                    type="number"
                    ref={stockref}
                    placeholder="Enter Product Quantity"
                    min="0"
                    step="1"
                />

                <label>Product Category</label>

                <input
                    type="text"
                    ref={categoryref}
                    placeholder="Enter Product Category"
                />

                <label>Product Image</label>

                <input
                    type="file"
                    ref={pictureref}
                    accept="image/*"
                    onChange={handleImage}
                />

                {preview && (

                    <div className="create-preview">

                        <img
                            src={preview}
                            alt="Product Preview"
                        />

                        <button
                            type="button"
                            onClick={() => {
                                pictureref.current.value = '';
                                setPreview(null);
                            }}
                        >
                            Remove Image
                        </button>

                    </div>

                )}

                {error && (
                    <p className="create-error">{error}</p>
                )}

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? 'Posting...' : 'Post Product'}
                </button>

                <button
                    type="button"
                    onClick={() => navigate('/view')}
                    disabled={loading}
                >
                    Cancel
                </button>

            </form>

        </div>

    );
}

export default Create;
