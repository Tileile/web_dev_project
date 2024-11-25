import { useState } from "react";
import { useAuthContext } from "./useAuthContext";
import { ApiError, User } from "../types";

export const useLogin = () => {
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const { dispatch } = useAuthContext()

    const Login = async (username: string, password: string) => {
        setIsLoading(true);
        setError('')

        const response = await fetch('/user/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        })
        const json: User | ApiError = await response.json()

        if (!response.ok) {
            setIsLoading(false)
            setError((json as ApiError).error)
        }
        if (response.ok) {
            localStorage.setItem('user', JSON.stringify(json));
            dispatch({ type: 'LOGIN', payload: json as User })
            setIsLoading(false)
        }
    }
    return { Login, isLoading, error }
}