import { useState, useEffect } from 'react';

interface User {
    username: string;
    email: string;
    phone: string;
    city: string;
    region: string;
    fullName: string;
}

interface Error {
    error: string;
}

const useUserState = () => {
    const [loggedIn, setLoggedIn] = useState(false);
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/user/whoami");
                const data: User | Error = await res.json();

                if (res.status === 200 && <User>data) {
                    setLoggedIn(true);
                    setUser(<User>data);
                } else {
                    setLoggedIn(false);
                    setUser(null);
                }
            } catch (error: any) {
                console.error(error, error.stack);
            }
        })();
    }, [])

    return {
        loggedIn,
        user
    };
}

export { useUserState };