// import { useState } from 'react';
import React from "react";

interface FooterProps {
    openSignUp: () => void;
}


export default function Footer({ openSignUp }: FooterProps) {
    return(

        // Huomio, mikäli footerissa alkaa ärsyttämään, että se näkyy aina alhaalla isoilla näytöillä, niin fixed pois tageista
        <footer className="bg-gradient-to-r from-dark-green to-light-green flex flex-col items-center justify-center md:flex-row md:justify-between w-full 2xl:bottom-0">

            <div className="flex flex-col items-start md:items-start justify-center p-6 mx-20 my-5">
                <h2 className="text-xl text-white">About us</h2>
                <p className='text-accent-bg'>We are group 1, and this is our website</p>
                <p className='text-accent-bg p-1'>Contact information</p>
                <ul>
                    <li className="text-accent-bg p-1/4"> - Phone number: </li>
                    <li className="text-accent-bg p-1/4"> - Email: </li>
                </ul>
            </div>
            {/*Buttons*/}

            {/*Social media*/}
            <div className='flex flex-col items-center justify-center p-6 md:mx-20 my-5'>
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