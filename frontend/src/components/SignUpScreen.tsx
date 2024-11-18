import { useState } from "react";
import { useEffect } from "react";
import React from 'react';
import { useNavigate } from "react-router-dom";
/*
interface SignUpProps {
    
    isOpen: boolean;
    onClose: () => void;
    
    // onSubmit: (SignUpInfo: { name: string, password: string, phone: string, email: string, address: string, region: string }) => void;
}
    */




export default function SignUp() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    
    const [password, setPassword] = useState("");
    const [passwordAgain, setPasswordAgain] = useState("");
    const passWordRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]{8,}$/ // vähintään 8 merkkiä, vähintään yksi numero ja yksi kirjain
    
    const [phone, setPhone] = useState("");
    
    const [email, setEmail] = useState("");
    const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/; // Tätä ei vielä implementoitu, browserin oma tarkistus riittää tässä vaiheessa.
    
    const [street, setStreet] = useState("");
    const [postNumber, setPostNumber]= useState("");
    const [city, setCity] = useState("");
    const [region, setRegion] = useState(""); // esim uusimaa, lappi jne.

    const [formValid, setFormValid] = useState(false); // boolean. Tarkistaa onko inputit täytetty
    const [isSubmitted, setIsSubmitted] = useState(false); // Sitä varten, että voidaan laittaa joku viesti käyttäjälle, että rekisteröityminen onnistui
    
    const [passWordValid, setPasswordValid] = useState(false);
    const [psRepeatValid, setpsRepeatValid] = useState(false); // Nämä kaksi sitä varten, että voidaan säätää password-fieldejä

    // Tarkistaa onko inputit täytetty. vaikuttaa submit-nappiin
    useEffect(() => {
        setFormValid(!!name && !!password && !!phone && !!email && !!street && !!postNumber && !!city && !!region);
    } , [name, password, phone, email, street, postNumber, city, region]);

    // Poistaa inputit kun suljetaan.
    /*
    useEffect(() => {
        if (!isOpen) {
            setName("");
            setPassword("");
            setPasswordAgain("");
            setPhone("");
            setEmail("");
            setStreet("");
            setPostNumber("");
            setCity("");
            setRegion("");
        }
    }, [isOpen]);
    */

    useEffect(() => {
        setPasswordValid(passWordRegex.test(password));
    }, [password]);

    useEffect(() => {
        setpsRepeatValid(password === passwordAgain && passWordValid);
    }, [passwordAgain]);

    /*

    if (!isOpen) {
        return null;
    }
        */

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // TÄhän kohtaa pitää pistää sitten jotain tsekkejä, että onko formi validi.

        const signUpInfo = {
            name, password, phone, email, street, postNumber, city, region, submittedOn: new Date()
        };

        console.log(signUpInfo);
        setIsSubmitted(true);

        setName("");
        setPassword("");
        setPhone("");
        setEmail("");
        setStreet("");
        setPostNumber("");
        setCity("");
        setRegion("");
        navigate('/login');
        
       
        setTimeout(() => {
            setIsSubmitted(false);
            // onClose();
            navigate('/login');
        }, 2000);
    };

    const  handleClose = () => {
        navigate('/');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-50" ></div>

            <div className="relative bg-accent-bg rounded-md shadow-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4 text-center">
                    {isSubmitted ? "Thank you for signing up!" : "Sign up"}
                </h2>
                <form onSubmit={onSubmit} className="flex flex-col space-y-4">
                    <input type="text"
                    placeholder=" Name"
                    value={name}
                    onChange={e => setName(e.target.value)} 
                    id="name"
                    className="rounded-md  pl-1"
                    />

                    <input type="password"
                    placeholder=" Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)} 
                    id="password"
                    className={`rounded-md px-1 border border-3 ${passWordValid ? "border-green-500" : "border-red-500"} focus:outline-none focus:ring-0`}
                    />

                    <input type="password"
                    placeholder=" Type password again"
                    value={passwordAgain}
                    onChange={e => setPasswordAgain(e.target.value)} 
                    id="passwordagain"
                    className={`rounded-md px-1 border border-3 ${psRepeatValid ? "border-green-500" : "border-red-500"} focus:outline-none focus:ring-0`}
                    />

                    <input type="text"
                    placeholder=" Phone"
                    value={phone}
                    onChange={e => setPhone(e.target.value)} 
                    id="phone"
                    className="rounded-md px-1" 
                    />

                    <input type="email"
                    placeholder=" Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)} 
                    id="email"
                    className="rounded-md px-1"
                    />

                    <input type="text"
                    placeholder=" Street name and number"
                    value={street}
                    onChange={e => setStreet(e.target.value)} 
                    id="street"
                    className="rounded-md px-1"
                    />

                    <input type="text"
                    placeholder=" Post number"
                    value={postNumber}
                    onChange={e => setPostNumber(e.target.value)} 
                    id="postNumber"
                    className="rounded-md px-1"
                    />

                    <input type="text"
                    placeholder=" City"
                    value={city}
                    onChange={e => setCity(e.target.value)} 
                    id="city"
                    className="rounded-md px-1"
                    />

                    <input type="text"
                    placeholder=" Region"
                    value={region}
                    onChange={e => setRegion(e.target.value)} 
                    id="region"
                    className="rounded-md px-1"
                    />

                    <button
                    type="submit"
                    disabled={!formValid}
                    className={`px-4 py-2 ${formValid ? " bg-light-green text-dark-green rounded-md hover:bg-dark-green hover:text-accent-bg" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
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
    )



}