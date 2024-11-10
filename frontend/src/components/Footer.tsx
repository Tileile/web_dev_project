import { useState } from 'react';


export default function Footer() {
    return(
        <footer className="bg-gradient-to-r from-green-700 to-green-500 flex justify-around w-full">

            <div className="flex flex-col justify-center p-6">
                <p className='text-green-100 p-1'>About us, tästä linkki ehkä</p>
                <p className='text-green-100 p-1'>COntact information</p>
                <ul>
                    <li className="text-green-100 p-1/4"> - Phone number: </li>
                    <li className="text-green-100 p-1/4"> - Email: </li>
                </ul>
            </div>

            <div className='flex items-center justify-center p-6'>
                <a className='text-green-100 bg-green-500 border border-2 rounded-md p-2 mx-2 border-green-100 hover:bg-green-400 shadow-md shadow-green-300' href="login">Log in</a>
                <a className='text-green-100 bg-green-500 border border-2 rounded-md p-2 mx-2 border-green-100 hover:bg-green-400 shadow-md shadow-green-300' href="sign_up">Sign up</a>
                <a className='text-green-100 bg-green-500 border border-2 rounded-md p-2 mx-2 border-green-100 hover:bg-green-400 shadow-md shadow-green-300' href="profile">Your profile</a>
            </div>

            <div className='flex flex-col items-center justify-center p-6'>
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