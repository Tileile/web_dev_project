import { useState } from "react";
import { useParams } from "react-router-dom"

const test = {
    image: [
        "https://picsum.photos/300?random=1",
        "https://picsum.photos/300?random=2",
        "https://picsum.photos/300?random=3",
    ],
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!",
    price: 100,
    listingType: "Sell",
    seller: "Seller name",
    itemName: "Placeholder Name",
}

const Listing = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % test.image.length);
    };

    const prevImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + test.image.length) % test.image.length);
    };

    return (
        <div className="container mx-auto bg-main-bg rounded-2xl p-5 mt-10 mb-10 flex justify-center max-w-fit ">
            <div className="">
                <h1 className="relative text-center w-full font-bold p-6">{test.itemName}</h1>
                <section className="relative flex justify-center w-full h-[400px]">
                    <button
                        onClick={prevImage}
                        className="relative left-0 top-1/2 mr-[4rem] transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:left-10 h-[50px] hidden sm:block"
                    >
                        ←
                    </button>

                    <img
                        src={test.image[currentIndex]}
                        alt={test.itemName}
                        className="w-full max-w-lg touch-action-none"
                    />

                    <button
                        onClick={nextImage}
                        className="relative right-0 top-1/2 ml-[4rem] transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:right-10 h-[50px] hidden sm:block"
                    >
                        →
                    </button>
                </section>

                <section className="flex flex-col sm:flex-row justify-center w-full gap-4 mt-5">
                    <div className="max-w-[400px] items-start overflow-y-auto">
                        <p>{test.desc}</p>
                    </div>
                    <div className="max-w-fit flex flex-col items-start ">
                        <p><strong>Price:</strong> {test.price}</p>
                        <p><strong>Listing Type:</strong> {test.listingType}</p>
                        <p><strong>Seller:</strong> {test.seller}</p>
                        <button className="mt-10 p-2 bg-accent-bg rounded-2xl w-[120px]">Make an offer</button>
                        <button className="mt-1 p-2 bg-light-green rounded-2xl w-[120px]">Contact seller</button>
                    </div>
                </section>
            </div>
        </div>


    )
}

export default Listing
