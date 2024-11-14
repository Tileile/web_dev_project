// import { useState } from 'react';
import React from "react";

interface FooterProps {
    openSignUp: () => void;
}


export default function Footer({ openSignUp }: FooterProps) {
    return(

        // Huomio, mikäli footerissa alkaa ärsyttämään, että se näkyy aina alhaalla isoilla näytöillä, niin fixed pois tageista
        <footer className="bg-gradient-to-r from-dark-green to-light-green flex flex-col md:flex-row justify-around w-full 2xl:fixed 2xl:bottom-0">

            <div className="flex flex-col justify-start md:justify-center p-6">
                <p className='text-accent-bg'>About us, tästä linkki ehkä</p>
                <p className='text-accent-bg p-1'>COntact information</p>
                <ul>
                    <li className="text-accent-bg p-1/4"> - Phone number: </li>
                    <li className="text-accent-bg p-1/4"> - Email: </li>
                </ul>
            </div>
            {/*Buttons*/}
            <div className='flex flex-col md:flex-row items-start md:items-center justify-center p-4 md:p-6 text-white'>
                <a className='inline-flex justify-items-center justify-center text-xl bg-orange-600 rounded-md px-3 py-1 my-2 md:mx-2 hover:bg-orange-700 shadow-md shadow-orange-300 font-bold' href="login">Log in</a>
                {/*<a className='inline-flex justify-items-center justify-center text-xl bg-orange-600 rounded-md px-3 py-1 my-2 md:mx-2 hover:bg-orange-700 shadow-md shadow-orange-300 font-bold' href="#" onClick={(e) => { e.preventDefault(); onSignUpClick();}}>Sign up</a>*/}
                <button onClick={openSignUp} className="inline-flex justify-items-center justify-center text-xl bg-orange-600 rounded-md px-3 py-1 my-2 md:mx-2 hover:bg-orange-700 shadow-md shadow-orange-300 font-bold">
                    Sign Up
                </button>
                <a className='inline-flex justify-items-center justify-center text-xl bg-orange-600 rounded-md px-3 py-1 my-2 md:mx-2 hover:bg-orange-700 shadow-md shadow-orange-300 font-bold' href="profile">Your profile</a>
            </div>

            {/*Social media*/}
            <div className='flex flex-col items-start md:items-center justify-center p-6'>
                <ul>
                    <li className='flex justify-between'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Discord</span>
                            <img src="asdafs" alt="picture" className='self-end'/>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Facebook</span>
                            <img src="asdafs" alt="picture"/>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Instagram</span>
                            <img src="asdafs" alt="picture"/>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Twitter</span>
                            <img src="asdafs" alt="picture"/>
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    )
}