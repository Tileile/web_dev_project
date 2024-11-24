import { createContext, useEffect, useReducer } from "react";
import { User } from "../types";

type UserContextType = {
    data: LogonData;
    refresh: () => void;
    dispatch: React.Dispatch<LogonAction>;
}

type LogonData = {
    loggedIn: boolean;
    user: User | null;
}

export const UserContext: React.Context<UserContextType | null> = createContext<UserContextType | null>(null);

type LogonAction = {
    type: "LOGIN";
    payload: User;
} | {
    type: "LOGOUT";
}

export const authReducer = (state: LogonData, action: LogonAction) => {
    switch (action.type) {
        case 'LOGIN':
            return { loggedIn: true, user: action.payload }
        case 'LOGOUT':
            return { loggedIn: false, user: null }
        default:
            return state
    }
}

export const AuthContextProvider = ({ children }: any) => {
    const [state, dispatch]: [LogonData, React.Dispatch<LogonAction>] = useReducer(authReducer, { loggedIn: false, user: null })

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const user = storedUser ? JSON.parse(storedUser) : null;

        if (user) {
            dispatch({ type: 'LOGIN', payload: user });
        }
    }, [])

    useEffect(() => {
        (async () => refreshLogin(dispatch))();
    }, [])

    return (
        <UserContext.Provider value={{ data: state, refresh: () => refreshLogin(dispatch), dispatch }}>
            {children}
        </UserContext.Provider>
    )
}

export const refreshLogin = async (dispatch: React.Dispatch<LogonAction>) => {
    try {
        const response = await fetch('/user/whoami', {
            method: 'GET',
            credentials: 'include', // Send cookies for refresh token check
        });

        if (response.ok) {
            const data = await response.json();
            if (data as User) {
                localStorage.setItem('user', JSON.stringify({ ...data }));
                dispatch({ type: 'LOGIN', payload: data });
            }
        } else {
            console.log('Token validation failed. Logging out.');
            localStorage.removeItem('user');
            dispatch({ type: 'LOGOUT' });
        }
    } catch (error) {
        console.error('Error validating token:', error);
        localStorage.removeItem('user');
        dispatch({ type: 'LOGOUT' });
    }
}