import axios from 'axios';
import { useEffect, useState } from 'react';

import Productdetails from './Productdetails';
import '../css/Viewproducts.css';

function Viewproducts() {

    const [data, setData] = useState([]);
    const [categories, setCategories] = useState([]);

    const [selectedCategory, setSelectedCategory] = useState('all');

    const [nexturl, setNexturl] = useState(null);
    const [previousurl, setPreviousurl] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const token = localStorage.getItem('token');

    const fetchProducts = async (url) => {
        try {
            setLoading(true);
            setError('');

            const response = await axios.get(url, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            console.log('Product API response:', response.data);

            const products = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            setData(products);

            setNexturl(response.data.next || null);
            setPreviousurl(response.data.previous || null);

        } catch (err) {
            console.log('Product error:', err);
            setError('Unable to load products. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get(
                'http://127.0.0.1:8000/products/category/',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const categoryData = Array.isArray(response.data)
                ? response.data
                : response.data.results || [];

            setCategories(categoryData);

        } catch (err) {
            console.log('Category error:', err);
        }
    };

    useEffect(() => {
        fetchProducts('http://127.0.0.1:8000/products/product/');
        fetchCategories();
    }, []);

    const filteredProducts = data.filter((obj) => {
        if (selectedCategory === 'all') {
            return true;
        }

        const categoryId =
            typeof obj.category === 'object'
                ? obj.category?.catid
                : obj.category;

        return String(categoryId) === String(selectedCategory);
    });

    return (
        <div className="shop-container">

            <div className="shop-heading">
                <span className="shop-tag">OUR COLLECTION</span>
                <h1>Discover Our Products</h1>
                <p>Find your favourite products at the best prices.</p>
            </div>

            <div className="category-container">

                <div className="category-heading">
                    <h2>Shop By Category</h2>
                    <p>Select a category to view products.</p>
                </div>

                <div className="category-buttons">

                    <button
                        className={
                            selectedCategory === 'all'
                                ? 'category-item selected'
                                : 'category-item'
                        }
                        onClick={() => setSelectedCategory('all')}
                    >
                        All Products
                    </button>

                    {categories.map((cat) => (
                        <button
                            key={cat.catid}
                            className={
                                String(selectedCategory) === String(cat.catid)
                                    ? 'category-item selected'
                                    : 'category-item'
                            }
                            onClick={() => setSelectedCategory(cat.catid)}
                        >
                            {cat.catname}
                        </button>
                    ))}

                </div>
            </div>

            <div className="shop-info">
                <h2>Available Products</h2>
                <span>{filteredProducts.length} Products</span>
            </div>

            {loading && <p>Loading products...</p>}

            {!loading && error && (
                <p>{error}</p>
            )}

            {!loading && !error && (
                <>
                    <div className="Viewpage">

                        {filteredProducts.length > 0 ? (

                            filteredProducts.map((obj) => (

                                <Productdetails
                                    key={obj.prdno}
                                    pno={obj.prdno}
                                    pname={obj.prdname}
                                    pprice={obj.price}
                                    ppicture={obj.picture || obj.images}
                                />

                            ))

                        ) : (

                            <div className="empty-products">
                                <h2>No Products Found</h2>
                                <p>No products available in this category.</p>
                            </div>

                        )}

                    </div>

                    {selectedCategory === 'all' && (
                        <div className="navigation">

                            <button
                                onClick={() => fetchProducts(previousurl)}
                                disabled={!previousurl}
                            >
                                Previous
                            </button>

                            <span>Explore Products</span>

                            <button
                                onClick={() => fetchProducts(nexturl)}
                                disabled={!nexturl}
                            >
                                Next
                            </button>

                        </div>
                    )}
                </>
            )}

        </div>
    );
}

export default Viewproducts;