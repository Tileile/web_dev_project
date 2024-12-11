import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Item } from "../../types.ts";
import { useAuthContext } from "../../hooks/useAuthContext.tsx";
import { useNotification } from "../../hooks/useNotification.tsx";
import { useSwipeable } from "react-swipeable";

const Listing: React.FC = () => {
    // State variables for the listing page
    const [currentIndex, setCurrentIndex] = useState(0); // Index of the current image
    const [listing, setListing] = useState<Item>(); // Listing data
    const [showContactSeller, setShowContactSeller] = useState(false); // Show contact seller dialog
    const [message, setMessage] = useState<string | undefined>(); // Message to send to the seller
    const { data } = useAuthContext(); // User data
    const { socket } = useNotification(); // Socket.io instance
    const navigate = useNavigate(); // Navigation function
    const { id } = useParams(); // Listing ID

    // Fetch the listing data
    useEffect(() => {
        const fetchListing = async () => {
            try {
                const response = await fetch(`/api/item/${id}`);
                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`);
                }
                const data = await response.json();
                setListing(data);
            } catch (error) {
                console.error("Failed to fetch listing:", error);
            }
        };

        fetchListing();
    }, [id]);

    // Function to navigate to the next image
    const nextImage = () => {
        setCurrentIndex((prevIndex) => (listing?.images ? (prevIndex + 1) % listing.images.length : prevIndex));
    };
    // Function to navigate to the previous image
    const prevImage = () => {
        setCurrentIndex((prevIndex) => (listing?.images ? (prevIndex - 1 + listing.images.length) % listing.images.length : prevIndex));
    };

    const handleContactSeller = async (username: string | undefined) => {
        if (!username) {
            navigate('/login');
            return;
        }
        if (!message) {
            console.error('Message is required');
            return;
        }
        if (!listing) {
            console.error('Listing not found');
            return;
        }

        try {
            const chatMessage = {
                sender: username,
                title: listing.title,
                related_item: listing._id,
                receiver: listing.seller_name,
                message,
            };
            // Create or find a chatroom with the seller
            const res = await fetch('/api/messages/startChat', {
                method: 'POST',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chatMessage }),
            });

            const data = await res.json();
            if (res.ok) {
                // Emit socket events to notify the seller
                socket?.emit('chatroomTitleChange', {
                    sender: username,
                    receiver: listing.seller_name,
                    related_item: listing._id,
                    time_created: new Date(),
                    title: listing.title,
                    roomId: data.roomId
                });
                // Emit socket events to send the message
                socket?.emit('chatMessage', {
                    sender: username,
                    receiver: listing.seller_name,
                    related_item: listing._id,
                    message: message,
                    time_created: new Date(),
                    roomId: data.roomId
                });

                setMessage(undefined);
                navigate(`/profile/messages`);
            } else {
                console.error('Failed to create chatroom');
            }
        } catch (error) {
            console.error('Error creating chatroom:', error);
        }
    };

    // Swipe handlers for mobile devices to swipe between images
    const swipeHandlers = useSwipeable({
        onSwipedLeft: nextImage,
        onSwipedRight: prevImage,
        trackMouse: true,
    });

    return (
        <div className="mx-auto container p-5 mt-10 mb-10 justify-center bg-main-bg dark:bg-accent-bg rounded-2xl">
            {/* Listing */}
            {listing && (
                <div className="relative">
                    {/* Breadcrumbs */}
                    {listing && (
                        <div>
                            <span
                                className="cursor-pointer text-blue-500 dark:text-blue-700"
                                onClick={() => navigate(`/search?query=&category=${encodeURIComponent(listing.mainCategory)}`)}
                                aria-label={`Category: ${listing.mainCategory}`}
                            >
                                {listing.mainCategory}
                            </span>
                            {listing.subCategory1 &&
                                <>
                                    <span className="text-black"> / </span>
                                    <span
                                        className="cursor-pointer text-blue-500 dark:text-blue-700"
                                        onClick={() => navigate(`/search?query=&subCategory1=${encodeURIComponent(listing.subCategory1)}`)}
                                        aria-label={`Subcategory 1: ${listing.subCategory1}`}
                                    >
                                        {listing.subCategory1 && listing.subCategory1}
                                    </span>
                                </>
                            }
                            {listing.subCategory2 &&
                                <>
                                    <span className="text-black"> / </span>
                                    <span
                                        className="cursor-pointer text-blue-500 dark:text-blue-700"
                                        onClick={() => navigate(`/search?query=&subCategory2=${encodeURIComponent(listing.subCategory2)}`)}
                                        aria-label={`Subcategory 2: ${listing.subCategory2}`}
                                    >
                                        {listing.subCategory2}
                                    </span>
                                </>
                            }
                        </div>
                    )}

                    <h1 className="text-center w-full font-bold p-6">{listing.title}</h1>
                    <section className="relative box-border flex h-full w-full shadow max-h-[60vh]">
                        <button
                            onClick={prevImage}
                            className="absolute left-0 max-w-max max-h-max top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:left-10 hidden sm:block justify-center"
                            aria-label="Previous image"
                        >
                            ←
                        </button>
                        {/* Image with swipe handlers for mobile */}
                        <img
                            {...swipeHandlers}
                            src={`/${listing.images[currentIndex]}`}
                            alt={listing.title}
                            className="object-contain object-center cursor-pointer mx-auto"
                            aria-label={`Image ${currentIndex + 1} of ${listing.images.length}`}
                        />

                        <button
                            onClick={nextImage}
                            className="absolute right-0 max-w-max max-h-max top-1/2 transform -translate-y-1/2 bg-white text-black px-4 py-2 rounded-full shadow-lg md:right-10 hidden sm:block justify-center"
                            aria-label="Next image"
                        >
                            →
                        </button>
                    </section>

                    <div className="flex justify-center space-x-2 mt-4 ">
                        {listing.images.map((_, index) => (
                            <div
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full ${index === currentIndex ? "bg-blue-500" : "bg-gray-300"}`}
                                aria-label={`Select image ${index + 1}`}
                            ></div>
                        ))}
                    </div>

                    {/* Tags */}
                    <section className="flex flex-wrap gap-2 mt-5">
                        {listing?.tags?.map((tag, index) => (
                            <span key={index} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm" aria-label={`Tag: ${tag}`}>
                                {tag}
                            </span>
                        ))}
                    </section>

                    <section className="flex flex-col md:flex-row w-full gap-4 mt-5 box-border px-10 justify-between">
                        {/* Description */}
                        <div className="flex-[3] listings-start break-words right-0">
                            <p>{listing?.description}</p>
                        </div>

                        {/* Seller info */}
                        <div className="flex-1 flex flex-col listings-start left-0 leading-10">
                            <p><strong>Seller:</strong> {listing.seller_name}</p>
                            <p><strong>Condition:</strong> {listing.condition}</p>
                            <p><strong>Price:</strong> {listing.price}€</p>
                            <p><strong>Location:</strong> {listing.city}, {listing.region}</p>
                            {data.user?.username && data.user.username !== listing.seller_name && (
                                <>
                                    <button
                                        className="mt-1 p-2 bg-light-green hover:bg-dark-green hover:text-white rounded-2xl w-32 text-nowrap"
                                        onClick={() => setShowContactSeller(true)}
                                        aria-label="Contact seller"
                                    >
                                        Contact seller
                                    </button>
                                </>
                            )}
                        </div>
                    </section>

                    {/* Contact Seller dialog box */}
                    <div className={`fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 ${showContactSeller ? 'visible' : 'hidden'}`} aria-hidden={!showContactSeller}>
                        <div className="bg-white p-6 rounded-lg shadow-lg w-96" role="dialog" aria-labelledby="contact-seller-title">
                            <h2 id="contact-seller-title" className="text-xl font-bold mb-4">Contact Seller</h2>
                            <textarea
                                className="w-full p-2 border border-gray-300 rounded mb-4"
                                rows={4}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Type your message here..."
                                aria-label="Message to seller"
                            ></textarea>
                            <div className="flex justify-end space-x-2">
                                <button
                                    className="px-4 py-2 bg-gray-300 rounded"
                                    onClick={() => setShowContactSeller(false)}
                                    aria-label="Cancel"
                                >
                                    Cancel
                                </button>
                                <button
                                    className="px-4 py-2 bg-light-green text-white hover:bg-dark-green rounded disabled:opacity-50"
                                    onClick={() => handleContactSeller(data.user?.username)}
                                    disabled={!message}
                                    aria-label="Send message"
                                >
                                    Send
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Listing;
