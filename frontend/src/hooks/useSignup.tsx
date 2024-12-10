import { useReducer, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface User {
    username: string;
    password: string;
    phone: string;
    email: string;
    city: string;
    region: string;
    fullName: string;
}

type State = {
    name: string;
    username: string;
    password: string;
    passwordAgain: string;
    phone: string;
    email: string;
    street: string;
    postNumber: string;
    city: string;
    region: string;
    formValid: boolean;
    isSubmitted: boolean;
    passWordValid: boolean;
    psRepeatValid: boolean;
    error?: string;
};

type Region = {
    _id: string;
    name: string;
    cities: string[];
};

type Action = 
    | { type: 'SET_FIELD'; field: string; payload: any }
    | { type: 'SET_VALIDATION'; formValid: boolean }
    | { type: 'SET_ERROR'; payload: string }
    | { type: 'CLEAR_ERROR' }
    | { type: 'RESET' }
    | { type: 'SET_INITIAL'; payload: State };

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'SET_FIELD':
            return {
                ...state,
                [action.field]: action.payload
            };
        case 'SET_ERROR':
            return {
                ...state,
                error: action.payload
            };
        case 'SET_VALIDATION':
            return {
                ...state,
                formValid: action.formValid
            };
        case 'CLEAR_ERROR':
            return {
                ...state,
                error: ""
            };
        case 'SET_INITIAL':
            return {
                ...action.payload
            };
        case 'RESET':
            return { ...initialState };
        default: return state;
    }
};

const initialState: State = {
    name: "",
    username: "",
    password: "",
    passwordAgain: "",
    phone: "",
    email: "",
    street: "",
    postNumber: "",
    city: "",
    region: "",
    formValid: false,
    isSubmitted: false,
    passWordValid: false,
    psRepeatValid: false,
    error: ""
};

const useSignup = () => {
    const navigate = useNavigate();
    const [state, dispatchEvent] = useReducer(reducer, initialState);
    const [locations, setLocations] = useState<Region[]>([]);
    const [isPasswordFocused, setPasswordFocused] = useState(false);

    useEffect(() => {
        const fetchLocations = async () => {
            try {
                const response = await fetch("/api/locations/");
                if (response.ok) {
                    const data = await response.json();
                    setLocations(data as Region[]);
                } else {
                    console.error("Failed to fetch locations");
                }
            } catch (error) {
                console.error("Failed to fetch locations", error);
            }
        };

        fetchLocations();
    }, []);

    const passWordRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;

    const validatePassword = (password: string, repeatPassword: string) => {
        const passwordOK = passWordRegex.test(password);
        const repeatOK = passwordOK && password === repeatPassword;
        return { passwordOK, repeatOK };
    };

    useEffect(() => {
        const { passwordOK, repeatOK } = validatePassword(state.password, state.passwordAgain);
        dispatchEvent({ type: 'SET_FIELD', field: 'passWordValid', payload: passwordOK });
        dispatchEvent({ type: 'SET_FIELD', field: 'psRepeatValid', payload: repeatOK });
    }, [state.password, state.passwordAgain]);

    useEffect(() => {
        const formValid = !!(
            state.name &&
            state.username &&
            state.password &&
            state.phone &&
            state.email &&
            state.street &&
            state.postNumber &&
            state.city &&
            state.region &&
            state.passWordValid
        );

        if (state.formValid !== formValid) {
            dispatchEvent({ type: 'SET_VALIDATION', formValid });
        }
    }, [state]);

    const addUser = async (newUser: User) => {
        try {
            const res = await fetch("/user/sign-up", {
                method: "POST",
                body: JSON.stringify(newUser),
                headers: {
                    "Content-type": "application/json",
                },
            });

            if (!res.ok) {
                throw new Error("Failed to create user, no response from server");
            }

            const data = await res.json();
            console.log("New user added", data);
        } catch (error) {
            if (error instanceof Error) {
                console.error("Failed to create user", error.message);
            } else {
                console.error("Failed to create user", error);
            }
        }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!state.formValid) {
            dispatchEvent({
                type: 'SET_ERROR',
                payload: "Please fill in all the fields"
            });
            return;
        }

        const signUpInfo = {
            username: state.username,
            password: state.password,
            email: state.email,
            phone: state.phone,
            city: state.city,
            region: state.region,
            fullName: state.name
        };

        addUser(signUpInfo);
        dispatchEvent({ type: 'RESET' });
        navigate('/login');
    };

    const handleInputChange = (field: string, value: string) => {
        dispatchEvent({
            type: 'SET_FIELD',
            field,
            payload: value
        });
    };

    return {
        state,
        locations,
        isPasswordFocused,
        setPasswordFocused,
        handleSubmit,
        handleInputChange
    };
};

export default useSignup;