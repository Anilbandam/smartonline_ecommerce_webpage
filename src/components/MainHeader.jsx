
import '../css/MainHeader.css';

import cart from '../assets/cart.webp';

import { Link } from 'react-router-dom';

import { useContext } from 'react';

import { change } from '../context/AuthContext';

function MainHeader() {

    const { count, userdata } = useContext(change);

    return (

        <div className="header">

            <div className="title">
                <h1>Welcome to Onlineshopping</h1>
            </div>

            <div className="username">
                <p>Welcome, {userdata}</p>
            </div>

            <div className="cart">

                <Link to="/cart">
                    <img src={cart} alt="Shopping Cart" />
                </Link>

                <p>{count}</p>

            </div>

        </div>

    );
}

export default MainHeader;
