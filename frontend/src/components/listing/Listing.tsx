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

const Listing = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const { id } = useParams();
    console.log(id);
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
        setCurrentIndex((prevIndex) => (prevIndex + 1) % listing.image.length);
    };

    const prevImage = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + listing.image.length) % listing.image.length);
    };

    return (
        
            <div className="container mx-auto bg-main-bg rounded-2xl p-5 mt-10 mb-10 flex justify-center max-w-fit ">
                { listing && (
                <div>
                    <h1 className="relative text-center w-full font-bold p-6">{listing.title}</h1>
                    <section className="relative flex justify-center w-full h-[400px]">
                        <button
                            onClick={prevImage}
                            className="relative left-0 top-1/2 mr-[4rem] transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:left-10 h-[50px] hidden sm:block"
                        >
                            ←
                        </button>

                        <img
                            src={listing.image[currentIndex]}
                            alt={listing.title}
                            className="w-full max-w-lg touch-action-none"
                        />
                        <div>{ }</div>
                        <button
                            onClick={nextImage}
                            className="relative right-0 top-1/2 ml-[4rem] transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:right-10 h-[50px] hidden sm:block"
                        >
                            →
                        </button>
                    </section>

                    <section className="flex flex-col sm:flex-row justify-center w-full gap-4 mt-5">
                        <div className="max-w-[400px] listings-start overflow-y-auto">
                            <p>{listing?.description}</p>
                        </div>
                        <div className="max-w-fit flex flex-col listings-start ">
                            <p><strong>Price:</strong> {listing.price}</p>
                            <p><strong>Listing Type:</strong> sell</p>
                            <p><strong>Seller:</strong> {listing.seller}</p>
                            <button className="mt-10 p-2 bg-accent-bg rounded-2xl w-[120px]">Make an offer</button>
                            <button className="mt-1 p-2 bg-light-green rounded-2xl w-[120px]">Contact seller</button>
                        </div>
                    </section>
                </div>
                )}
            </div>


    );
};

export default Listing
