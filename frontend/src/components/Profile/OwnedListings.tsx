
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Item } from '../../types';
import { useAuthContext } from '../../hooks/useAuthContext';

function OwnedListings() {
    const [listings, setListings] = useState<Item[]>([]);
    const [isVisible, setIsVisible] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const { data } = useAuthContext()

    useEffect(() => {
        const fetchListing = async () => {
            setLoading(true);
            const items = await fetch(`/api/profile/items/${data.user?._id}`)
            if (items.ok) {
                setListings(await items.json() as Item[]);
                setLoading(false);
            }else{
                setError('Error fetching listings');
                setLoading(false);
            }       
        };

        fetchListing();
    }, [data]);

    const Listing = ({ item }: { item: Item }) => {
        const handleDelete = async () => {
            const response = await fetch(`/api/item/${item._id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setListings((prevListings) => prevListings.filter((listing) => listing._id !== item._id));
            }
            else {
                setError('Error deleting item');
            }
        };
        return (
            <div className="p-4 bg-white dark:bg-grey-100 rounded shadow-md flex flex-col justify-between">
                <div>
                    <h2 className="text-xl font-bold mb-2">{item.title}</h2>
                    <p className="text-gray-700">{item.description}</p>
                    <p className="text-gray-900 font-semibold mt-2">Price: ${item.price}</p>
                </div>
                <div className="flex justify-between mt-4">
                    <Link to={`/profile/item/${item._id}`}>
                        <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded">Edit</button>
                    </Link>
                    <button onClick={handleDelete} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded">Delete</button>
                </div>
            </div>
        );
    };

    const toggleVisibility = () => {
        setIsVisible((prev) => !prev);
    };

    return (

        <div className="h-full flex flex-col items-center justify-center mb-16 ">
            <div className='w-full bg-hint-of-green dark:bg-light-green flex justify-center rounded-t-lg'>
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
                <div className="relative full p-4 bg-main-bg rounded-b-lg">
                    {loading && (
                        <div className="flex justify-center" aria-label="Loading">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                        </div>
                    )}
                    {error && <div className="text-center p-4 text-red-500">{error}</div>}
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
