import { Routes, Route } from 'react-router-dom';

import Login from './Login';
import Register from './Register';
import LoginCheck from './Logincheck';

import Viewproducts from './Viewproducts';
import Create from './Create';
import Displaydetails from './Displaydetails';
import Cartdetails from './Cartdetails';
import Cartitemsdisplay from './Cartitemsdisplay';
import Orderdetails from './Orderdetails';

function Mainpage() {
    return (
        <Routes>
            {/* Public routes */}
            <Route path="/" element={<Login />} />
            <Route path="/reg" element={<Register />} />

            {/* Protected routes */}
            <Route element={<LoginCheck />}>
                <Route path="/view" element={<Viewproducts />} />
                <Route path="/create" element={<Create />} />

                <Route path="/Display/:id" element={<Displaydetails />} />

                <Route path="/cart" element={<Cartdetails />} />
                <Route path="/carttwo" element={<Cartitemsdisplay />} />
                <Route path="/order" element={<Orderdetails />} />
            </Route>

            {/* Unknown URL */}
            <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
    );
}

export default Mainpage;