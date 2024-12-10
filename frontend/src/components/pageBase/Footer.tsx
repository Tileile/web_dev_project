export default function Footer() {
    return (
        // Huomio, mikäli footerissa alkaa ärsyttämään, että se näkyy aina alhaalla isoilla näytöillä, niin fixed pois tageista
        <footer className="bg-gradient-to-r from-dark-green to-light-green flex flex-col items-center justify-center md:flex-row md:justify-between w-full">

            <div className="flex flex-col items-start md:items-start justify-center p-6 mx-20 my-5">
                <h2 className="text-xl text-white">About us</h2>
                <p className='text-accent-bg'>SwapSpace is an online marketplace for buying, selling, and trading items between users. We focus on making item trading easy and hassle-free by allowing users to directly make offers with their listed products. Our platform provides a unique alternative to traditional marketplaces by specializing in item-for-item exchanges alongside conventional buying and selling options.</p>
                <p className='text-accent-bg p-1'>Contact information</p>
                <ul>
                    <li className="text-accent-bg p-1/4"> - Phone number: <span><a href="tel:123456789">123456789</a></span></li>
                    <li className="text-accent-bg p-1/4"> - Email: <span><a href="mailto:support@swapspace.com">support@swapspace.com</a></span></li>
                </ul>
            </div>
            {/*Buttons*/}

            {/*Social media*/}
            <div className='flex flex-col items-center justify-center p-6 md:mx-20 my-5'>
                <ul>
                    <li className='flex justify-between'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Discord</span>
                            <i className="my-auto fab fa-discord"></i>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Facebook</span>
                            <i className="my-auto fab fa-facebook"></i>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Instagram</span>
                            <i className="my-auto fab fa-instagram"></i>
                        </a>
                    </li>
                    <li className='flex'>
                        <a href="linkki" target="_blank" className='flex justify-between w-full'>
                            <span className='pr-5'>Twitter</span>
                            <i className="my-auto fab fa-twitter"></i>
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    )
}