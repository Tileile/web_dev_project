import { useState, useEffect } from 'react';

const useUserState = () => {
    const [loggedIn, setLoggedIn] = useState(false);
    // const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/user/whoami");
                const data = await res.json();

                if (res.status === 200) {
                    setLoggedIn(true);
                } else {
                    setLoggedIn(false);
                }
            } catch (error: any) {
                console.error(error, error.stack);
            }
        })();
    }, [])

    return {
        loggedIn
    };
}

export { useUserState };