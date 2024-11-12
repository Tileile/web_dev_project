import { useState } from "react";
import React from 'react';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    // onSubmit: (SignUpInfo: { name: string, password: string, phone: string, email: string, address: string, region: string }) => void;
}




export default function SignUp({ isOpen, onClose }: ModalProps) {

    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [region, setRegion] = useState("");

    if (!isOpen) {
        return null;
    }

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const signUpInfo = {
            name, password, phone, email, address, region, submittedOn: new Date()
        };

        console.log(signUpInfo);

        setName("");
        setPassword("");
        setPhone("");
        setEmail("");
        setAddress("");
        setRegion("");

        onClose();
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-50" onClick={onClose}></div>

            <div className="relative bg-accent-bg rounded-md shadow-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Sign up</h2>
                <form onSubmit={onSubmit} className="flex flex-col space-y-4">
                    <input type="text"
                    placeholder=" Name"
                    value={name}
                    onChange={e => setName(e.target.value)} 
                    id="name"
                    />

                    <input type="text"
                    placeholder=" Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)} 
                    id="password"
                    />

                    <input type="text"
                    placeholder=" Phone"
                    value={phone}
                    onChange={e => setPhone(e.target.value)} 
                    id="phone"
                    />

                    <input type="text"
                    placeholder=" Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)} 
                    id="email"
                    />

                    <input type="text"
                    placeholder=" Address"
                    value={address}
                    onChange={e => setAddress(e.target.value)} 
                    id="address"
                    />

                    <input type="text"
                    placeholder=" Region"
                    value={region}
                    onChange={e => setRegion(e.target.value)} 
                    id="name"
                    />

                    <button
                    type="submit"
                    className="px-4 py-2 bg-light-green text-dark-green rounded-md hover:bg-dark-green hover:text-accent-bg"
                    >Create an account</button>

                </form>

                <button
                className="absolute top-2 right-2 text-2xl text-gray-500 hover:text-black"
                onClick={onClose}>
                    &times;
                </button>
            </div>
        </div>
    )



}

/*
export default function SignUp() {

    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [region, setRegion] = useState("");

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const signUpInfo = {
            name, password, phone, email, address, region, submittedOn: new Date()
        };

        console.log(signUpInfo);

        setName("");
        setPassword("");
        setPhone("");
        setEmail("");
        setAddress("");
        setRegion("");
    }

    return (
        <div>
            <h2>Sign up</h2>
            <form onSubmit={onSubmit}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name"
                    onChange={e => setName(e.target.value)}
                    value={name} />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>

    )
} 
    */