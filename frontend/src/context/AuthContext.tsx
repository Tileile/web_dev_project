import { createContext, useEffect, useReducer } from "react";
import { User } from "../types";

type UserContextType = {
    loggedIn: boolean;
    user: User | null;
    refresh: () => void;
}

export const UserContext: React.Context<UserContextType> = createContext<UserContextType>({ loggedIn: false, user: null, refresh: () => { } });


export const authReducer = (state: any, action: any) => {
    switch (action.type) {
        case 'LOGIN':
            return { user: action.payload }
        case 'LOGOUT':
            return { user: null }
        default:
            return state
    }
}

export const AuthContextProvider = ({ children }: any) => {
    const [state, dispatch] = useReducer(authReducer, { user: null })

    useEffect(() => {

        const validateToken = async () => {
            try {
                const storedUser = localStorage.getItem('user');
                const user = storedUser ? JSON.parse(storedUser) : null;

                const response = await fetch('/user/whoami', {
                    method: 'GET',
                    credentials: 'include', // Send cookies for refresh token check
                });

                if (response.ok) {
                    const data = await response.json();
                    if (data as User) {
                        console.log('New access token received and stored.');
                        localStorage.setItem('user', JSON.stringify({ ...data }));
                        dispatch({ type: 'LOGIN', payload: data });
                    }
                } else {
                    console.log('Token validation failed. Logging out.');
                    dispatch({ type: 'LOGOUT' });
                }
            } catch (error) {
                console.error('Error validating token:', error);
                dispatch({ type: 'LOGOUT' });
            }
        };

        validateToken();
    }, []);

    return (
        <UserContext.Provider value={{ ...state, dispatch }}>
            {children}
        </UserContext.Provider>
    )
}