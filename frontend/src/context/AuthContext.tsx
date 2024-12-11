import { createContext, useEffect, useReducer } from "react";
import { User } from "../types";

// type of the data contained within the auth context
type UserContextType = {
    data: LogonData;
    refresh: () => void;
    dispatch: React.Dispatch<LogonAction>;
}

// type of the logon data
type LogonData = {
    loggedIn: boolean;
    user: User | null;
}

// create the user context
export const UserContext: React.Context<UserContextType | null> = createContext<UserContextType | null>(null);

// type of the logon action
type LogonAction = {
    type: "LOGIN";
    payload: User;
} | {
    type: "LOGOUT";
}

// reducer for the logon action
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

// provider for the auth context
export const AuthContextProvider = ({ children }: any) => {
    // get the user from local storage so we avoid flashing an unauthenticated state
    const storedUser = localStorage.getItem('user');
    const localUser = storedUser ? { loggedIn: true, user: JSON.parse(storedUser) } : { loggedIn: false, user: null };

    const [state, dispatch]: [LogonData, React.Dispatch<LogonAction>] = useReducer(authReducer, localUser)

    // refresh the login state when the component mounts to make sure that the user is still logged in
    useEffect(() => {
        (async () => refreshLogin(dispatch))();
    }, [])

    // wrap the application in the user context provider
    return (
        <UserContext.Provider value={{ data: state, refresh: () => refreshLogin(dispatch), dispatch }}>
            {children}
        </UserContext.Provider>
    )
}

// function to refresh the login state
export const refreshLogin = async (dispatch: React.Dispatch<LogonAction>) => {
    try {
        // check if the user is still logged in
        const response = await fetch('/user/whoami', {
            method: 'GET',
            credentials: 'include', // Send cookies for refresh token check
        });

        // if the response is ok, set the user in the local storage and the state
        if (response.ok) {
            const data = await response.json();
            if (data as User) {
                localStorage.setItem('user', JSON.stringify({ ...data }));
                dispatch({ type: 'LOGIN', payload: data });
            }
        } else {
            // if the response is not ok, log the user out
            localStorage.removeItem('user');
            dispatch({ type: 'LOGOUT' });
        }
    } catch (error) {
        // if an error occurs, log the error and log the user out
        console.error('Error validating token:', error);
        localStorage.removeItem('user');
        dispatch({ type: 'LOGOUT' });
    }
}