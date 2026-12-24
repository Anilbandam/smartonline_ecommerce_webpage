
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';

import { change } from '../context/AuthContext';

import '../css/Navbar.css';

function Navbar() {

    const navigate = useNavigate();

    const {
        setLoggedin,
        setUserdata,
        setCount
    } = useContext(change);

    const logout = () => {

        localStorage.removeItem('token');
        localStorage.removeItem('username');

        setLoggedin(false);
        setUserdata('');
        setCount(0);

        navigate('/', { replace: true });

    };

    return (

        <div className="navbar">

            <Link to="/view">Home</Link>

            <Link to="/view">View</Link>

            <Link to="/create">Create</Link>

            <Link to="/order">Orders</Link>

            <button onClick={logout}>
                Logout
            </button>

        </div>

    );
}

export default Navbar;
