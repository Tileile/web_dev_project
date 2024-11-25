import { useState } from "react";
import { useEffect } from "react";
import { useReducer } from "react";
import React from 'react';
import { useNavigate } from "react-router-dom";


// 2. Säädä fieldit vastaamaan sitä modelia
// 3. Tee se yhdistäminen backendiin, jotta saadaan jotain dataa sinne
// 4. Tee se custom-hook sitä input-validointia varten, ja tuo se oleellisiin kenttiin.
// 5. Kysy chatilta, että onko jotain parannettavaa. 
// 6. Viimeistele, ja katso että suht ok. SItten vaan puske omaan branchiin.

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
    formValid: boolean; // Vaikuttaa submit-nappiin
    isSubmitted: boolean; // Antaa viestin käyttäjälle, että käyttäjän luominen onnistui
    passWordValid: boolean; // salasanan tsekkaamista varten
    psRepeatValid: boolean;
    error?: string;
};

type Action = 
    | { type: 'SET_FIELD'; field: string; payload: any }
    | { type: 'SET_VALIDATION'; formValid: boolean }
    | { type: 'SET_ERROR'; payload: string }
    | { type: 'CLEAR_ERROR' }
    | { type: 'RESET' }
    | { type: 'SET_INITIAL'; payload: State }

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
            }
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
            return {...initialState};
        default: return state;
    };
};

const initialState = {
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


export default function SignUp() {

    const navigate = useNavigate();

    const [state, dispatchEvent] = useReducer(reducer, initialState);


    const [isPasswordFocused, setPasswordFocused] = useState(false);

    const [isPasswordValid, setPasswordValid] = useState(false);
    const [isRepeatValid, setRepeatValid] = useState(false);
    

    const passWordRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/  // 8 merkkiä, ja vähintään 1 numero ja kirjain
    
    useEffect(() => {
        const passwordOK = passWordRegex.test(state.password);
        if (passwordOK) {
            setPasswordValid(true);
        } else {
            setPasswordValid(false);
        }
    }, [state.password])

    useEffect(() => {
        const repeatOK = passWordRegex.test(state.passwordAgain);
        if (repeatOK && state.passwordAgain == state.password) {
            setRepeatValid(true);
        } else {
            setRepeatValid(false);
        }
    }, [state.passwordAgain])


       

    useEffect(() => { // TÄmän ideana on seurata, että onko formi validi. Voi sitten aktivoida submit-napin
        const passwordValid = passWordRegex.test(state.password);
        // const repeatValid = state.password === state.passwordAgain && passwordValid && state.passwordAgain !== " ";
        const formValid = !!(  // Eli salis oikein molemmissa, ja kaikissa kentissä jotain
            state.name &&
            state.username &&
            state.password &&
            state.phone &&
            state.email &&
            state.street &&
            state.postNumber &&
            state.city &&
            state.region &&
            passwordValid
            // repeatValid
        );

        if (state.passWordValid !== passwordValid ||/* state.psRepeatValid !== repeatValid ||*/ state.formValid !== formValid) {
            dispatchEvent({ type: 'SET_VALIDATION', formValid });
            dispatchEvent({ type: 'SET_FIELD', field: 'passWordValid', payload: passwordValid.toString() });
            // dispatchEvent({ type: 'SET_FIELD', field: 'psRepeatValid', payload: repeatValid.toString() });
        }}, [state.name, state.username, state.password, state.phone, state.email, state.street, state.postNumber, state.city, state.region, state.passwordAgain]);


    const addUser = async (newUser: User ) => {
        console.log("moved to addUser", newUser);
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
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // TÄhän kohtaa pitää pistää sitten jotain tsekkejä, että onko formi validi.
        if (!state.formValid) {
            dispatchEvent({
                type: 'SET_ERROR',
                payload: "Please fill in all the fields"
            });
            return
        }

        const signUpInfo = {
            username: state.username,
            password: state.password,
            email: state.email,
            phone: state.phone,
           // street: state.street,
           // postNumber: state.postNumber,
            city: state.city,
            region: state.region,
            fullName: state.name
        };

        console.log(signUpInfo);

        addUser(signUpInfo);



        dispatchEvent({ type: 'RESET' });
        navigate('/login');


        console.log(signUpInfo);

    };

    const  handleClose = () => {
        navigate('/');
    };

    const handleInputChange = (field: string, value: string) => {
        dispatchEvent({
            type: 'SET_FIELD',
            field,
            payload: value
        });
    };

    return (
        <div className="fixed bg-accent-bg md:bg-white inset-0 flex items-center justify-center overflow-y-auto">
            

            <div className="bg-accent-bg rounded-md md:shadow-lg p-6 w-full max-w-md max-h-lg">
                <h2 className="text-2xl font-bold mb-2 text-center">
                    {state.isSubmitted ? "Thank you for signing up!" : "Sign up"}
                </h2>
                <h3  className="text-lg font-bold mb-2 text-center">
                    Please fill in all fields
                </h3>
                <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
                    <div className="flex flex-col md:flex-wrap md:flex-row p-1 justify-between">
                        <label htmlFor="name" className="text-lg">Full Name:</label>
                        <input type="text"
                        placeholder=" Name"
                        value={state.name}
                        onChange={(e) => handleInputChange('name', e.target.value,)} 
                        id="name"
                        className="rounded-md  pl-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-wrap md:flex-row p-1 justify-between">
                        <label htmlFor="username" className="text-lg">Username:</label>
                        <input type="text"
                        placeholder="Username"
                        value={state.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        id="username"
                        className="rounded-md pl-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-wrap md:flex-row p-1 justify-between relative">
                        <label htmlFor="password" className="text-lg">Password: </label>
                        <input type="password"
                        placeholder=" Password"
                        value={state.password}
                        onChange={(e) => handleInputChange('password', e.target.value,)} 
                        id="password"
                        onFocus={() => setPasswordFocused(true)}
                        onBlur={() => setPasswordFocused(false)}
                        className={`rounded-md px-1 border border-3 ${isPasswordValid ? "border-green-500" : "border-red-500"} focus:outline-none focus:ring-0`}
                        />
                        <div
                            className={`absolute top-8 mt-1 w-full bg-gray-50 border border-gray-300 rounded-md shadow-lg p-3 text-sm text-gray-700 transition-all duration-300 ease-in-out transform ${
                            isPasswordFocused ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}>
                                Password must contain at least 8 characters, one letter and one number
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="passwordAgain" className="text-lg">Repeat password: </label>
                        <input type="password"
                        placeholder=" Type password again"
                        value={state.passwordAgain}
                        onChange={(e) => handleInputChange('passwordAgain', e.target.value,)}
                        id="passwordAgain"
                        className={`rounded-md px-1 border border-3 ${isRepeatValid ? "border-green-500" : "border-red-500"} focus:outline-none focus:ring-0`}
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="phone" className="text-lg">Phone:</label>
                        <input type="text"
                        placeholder=" Phone"
                        value={state.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value,)} 
                        id="phone"
                        className="rounded-md px-1" 
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="email" className="text-lg">Email:</label>
                        <input type="email"
                        placeholder=" Email"
                        value={state.email}
                        onChange={(e) => handleInputChange('email', e.target.value,)}
                        id="email"
                        className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="street" className="text-lg">Address</label>
                        <input type="text"
                        placeholder=" Street name and number"
                        value={state.street}
                        onChange={(e) => handleInputChange('street', e.target.value,)}
                        id="street"
                        className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="postnro" className="text-lg">Post Number:</label>
                        <input type="text"
                        placeholder=" Post number"
                        value={state.postNumber}
                        onChange={(e) => handleInputChange('postNumber', e.target.value,)}
                        id="postNumber"
                        className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="city" className="text-lg">City/Town:</label>
                        <input type="text"
                        placeholder=" City"
                        value={state.city}
                        onChange={(e) => handleInputChange('city', e.target.value,)} 
                        id="city"
                        className="rounded-md px-1"
                        />
                    </div>

                    <div className="flex flex-col md:flex-row p-1 justify-between">
                        <label htmlFor="region" className="text-lg">Region</label>
                        <input type="text"
                        placeholder=" Region"
                        value={state.region}
                        onChange={(e) => handleInputChange('region', e.target.value,)} 
                        id="region"
                        className="rounded-md px-1"
                        />
                    </div>

                    <button
                    type="submit"
                    disabled={!state.formValid}
                    className={`px-4 py-2 ${state.formValid ? " bg-dark-green text-white rounded-md hover:bg-light-green hover:text-accent-bg" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                    >Create an account</button>

                </form>

                <button
                className="absolute top-2 right-2 text-2xl text-gray-500 hover:text-black"
                onClick={handleClose}
               >
                    &times;
                </button>
            </div>
        </div>
    );
}
