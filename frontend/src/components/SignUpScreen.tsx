import { useState } from "react";
import React from 'react';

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