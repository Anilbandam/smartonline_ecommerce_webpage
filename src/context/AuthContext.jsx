
import { createContext, useState } from 'react';

export const change = createContext();

function AuthContext({ children }) {

    const [loggedin, setLoggedin] = useState(
        !!localStorage.getItem('token')
    );

    const [userdata, setUserdata] = useState(
        localStorage.getItem('username') || ''
    );

    const [count, setCount] = useState(0);

    return (
        <change.Provider value={{
            loggedin,
            setLoggedin,
            userdata,
            setUserdata,
            count,
            setCount
        }}>
            {children}
        </change.Provider>
    );
}

export default AuthContext;
