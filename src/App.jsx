
import { BrowserRouter, useLocation } from 'react-router-dom';
import { useContext } from 'react';

import AuthContext, { change } from './context/AuthContext';

import Mainpage from './components/Mainpage';
import Navbar from './components/Navbar';
import MainHeader from './components/MainHeader';

import './App.css';

function AppContent() {

    const location = useLocation();

    const { loggedin } = useContext(change);

    const hideHeader = ['/', '/reg'].includes(location.pathname);

    return (
        <>
            {loggedin && !hideHeader && (
                <>
                    <MainHeader />
                    <Navbar />
                </>
            )}

            <Mainpage />
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AuthContext>
                <AppContent />
            </AuthContext>
        </BrowserRouter>
    );
}

export default App;
