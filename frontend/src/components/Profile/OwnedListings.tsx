
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Item } from '../../types';
import { useAuthContext } from '../../hooks/useAuthContext';


function OwnedListings() {
    const [listings, setListings] = useState<Item[]>([]);
    const [isVisible, setIsVisible] = useState(true);
    const { data } = useAuthContext()

    useEffect(() => {
        const fetchListing = async () => {
            console.log(data)
            const items = await fetch(`/api/profile/items/${data.user?._id}`)
            if (items.ok) {
                setListings(await items.json() as Item[]);
            }
        };

        fetchListing();
    }, [data]);

    const Listing = ({ item }: { item: Item }) => {
        return (
            <Link to={`/profile/item/${item._id}`}>
                <div className="p-4 bg-white rounded shadow-md">
                    <h2 className="text-xl font-bold mb-2">{item.title}</h2>
                    <p className="text-gray-700">{item.description}</p>
                    <p className="text-gray-900 font-semibold mt-2">Price: ${item.price}</p>
                </div>
            </Link >
        );
    };

    const toggleVisibility = () => {
        setIsVisible((prev) => !prev);
    };

    return (

        <div className="h-full flex flex-col items-center justify-center mb-16 ">
            <div className='w-3/4 bg-main-bg flex justify-center rounded-t-lg'>
                {listings.length === 0 && <div className="text-center p-4">No listings found</div>}
                {listings.length > 0 &&
                <button
                    onClick={toggleVisibility}
                    className="mt-4 mb-4 px-4 py-2 bg-blue-500 text-white rounded"
                >
                    {isVisible ? "Hide Listings" : "Show Listings"}
                </button>}
            </div>
            {isVisible && (
                <div className="relative w-3/4 p-4 bg-main-bg rounded-b-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {listings.map((item: Item, i) => (
                            <Listing key={i} item={item} />
                        ))}
                    </div>
                </div>
            )}
        </div>

    );
}

export default OwnedListings;
