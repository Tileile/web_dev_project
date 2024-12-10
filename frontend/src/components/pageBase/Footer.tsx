import facebook from '../../assets/facebook.png';
import twitter from '../../assets/twitter.png';
import linkedin from '../../assets/linkedin.png';

export default function Footer() {
    return (

        // Huomio, mikäli footerissa alkaa ärsyttämään, että se näkyy aina alhaalla isoilla näytöillä, niin fixed pois tageista
        <footer className="bg-gradient-to-b from-hint-of-green to-light-green dark:from-light-green dark:to-dark-green text-black dark:text-white flex flex-col items-center justify-center md:flex-row md:justify-between w-full 2xl:bottom-0" aria-label="Footer">

            <div className="flex flex-col items-start md:items-start justify-center p-6 mx-20 md:w-1/3 my-5">
                <h2 className="text-xl text-black dark:text-white">About us</h2>
                <p className='text-black dark:text-white'>SwapSpace is an online marketplace for buying and selling items between users. We focus on making transactions easy and hassle-free by allowing users to list their products and connect directly with interested buyers or sellers. Our platform provides a unique alternative to traditional marketplaces, emphasizing user-friendly features and streamlined processes for all your buying and selling needs.</p>
                <p className='text-black p-1 dark:text-white'>Contact information</p>
                <ul>
                    <li className="text-black p-1/4 dark:text-white"> - Phone number: <span><a href="tel:123456789">123456789</a></span></li>
                    <li className="text-black p-1/4 dark:text-white"> - Email: <span><a href="mailto:support@swapspace.com" className='text-black dark:text-white'>support@swapspace.com</a></span></li>
                </ul>
            </div>
            {/*Buttons*/}

            {/*Social media*/}
            <div className='flex flex-col items-center justify-center p-6 md:mx-20 my-5'>
                <ul>
                    <li className='flex justify-between'>
                        <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" className='flex justify-between w-full' aria-label="Discord">
                            <span className='pr-5'>Discord</span>
                            <i className="my-auto fab fa-discord"></i>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" className='flex justify-between w-full' aria-label="Facebook">
                            <span className='pr-5'>Facebook</span>
                            <i className="my-auto fab fa-facebook"></i>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" className='flex justify-between w-full' aria-label="Instagram">
                            <span className='pr-5'>Instagram</span>
                            <i className="my-auto fab fa-instagram"></i>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" className='flex justify-between w-full' aria-label="Twitter">
                            <span className='pr-5'>Twitter</span>
                            <i className="my-auto fab fa-twitter"></i>
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    )
}