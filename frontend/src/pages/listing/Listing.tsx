import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom"
import MockItemData from "../../MockItemData.ts"


interface Item {
    id: number;
    title: string;
    location: string;
    description: string;
    seller: string;
    price?: number;
    image: string[];
    date: Date;
}

const Listing: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const { id } = useParams();
    const [listing, setListing] = useState<Item | null>(null)


    useEffect(() => {
        const fetchListing = async () => {
            const selectedListing = await MockItemData.find((item: Item) => item.id === Number(id));

            if (selectedListing) {
                setListing((selectedListing));

            }
        };

        fetchListing();
    }, [id]);

    const nextImage = () => {
        setCurrentIndex((prevIndex) => (listing?.image ? (prevIndex + 1) % listing.image.length : prevIndex));
    };

    const prevImage = () => {
        setCurrentIndex((prevIndex) => (listing?.image ? (prevIndex - 1 + listing.image.length) % listing.image.length : prevIndex));
    };

    return (
        <div className="container mx-auto p-5 mt-10 mb-10 justify-center max-w-fit max-h-fit bg-main-bg rounded-2xl">
            {listing && (
                <div className="relative">
                    <h1 className="text-center w-full font-bold p-6">{listing.title}</h1>
                    <section className="relative flex h-full w-full shadow">
                        <button
                            onClick={prevImage}
                            className="absolute left-0 max-w-max max-h-max top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:left-10 hidden sm:block justify-center"
                        >
                            ←
                        </button>

                        <img
                            src={listing.image[currentIndex]}
                            alt={listing.title}
                            className=" object-contain object-center cursor-pointer mx-auto"
                        />

                        <button
                            onClick={nextImage}
                            className="absolute right-0 max-w-max max-h-max top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:right-10 hidden sm:block justify-center"
                        >
                            →
                        </button>
                    </section>

                    <div className="flex justify-center space-x-2 mt-4">
                        {listing.image.map((_, index) => (
                            <div
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-blue-500" : "bg-gray-300"}`}>
                            </div>
                        ))}
                    </div>

                    <section className="flex flex-col md:flex-row justify-center w-full gap-4 mt-5">
                        <div className="max-w-[400px] listings-start break-words">
                            <p>{listing?.description}</p>
                        </div>
                        <div className="max-w-fit flex flex-col listings-start ">
                            <p><strong>Price:</strong> {listing.price}</p>
                            <p><strong>Listing Type:</strong> sell</p>
                            <p><strong>Seller:</strong> {listing.seller}</p>
                            <button className="mt-10 p-2 bg-accent-bg rounded-2xl w-32 text-nowrap">Make an offer</button>
                            <button className="mt-1 p-2 bg-light-green rounded-2xl w-32 text-nowrap">Contact seller</button>
                        </div>
                    </section>
                </div>
            )}
        </div>


    );
};

export default Listing
