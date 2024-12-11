
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Item } from '../../types';
import { useAuthContext } from '../../hooks/useAuthContext';

/**
 * OwnedListings Component
 * Displays a grid of listings owned by the current user with options to edit and delete
 */
function OwnedListings() {
    // State management for listings data and UI controls
    const [listings, setListings] = useState<Item[]>([]); // Stores user's listings
    const [isVisible, setIsVisible] = useState(true);     // Controls visibility of listings grid
    const [error, setError] = useState<string | null>(null); // Stores error messages
    const [loading, setLoading] = useState(false);        // Tracks loading state
    const { data } = useAuthContext()                     // Get user data from auth context

    // Fetch user's listings on component mount and when user data changes
    useEffect(() => {
        const fetchListing = async () => {
            setLoading(true);
            const response = await fetch(`/api/profile/items/${data.user?._id}`)
            const items = await response.json()
            if (response.ok) {
                setListings(items as Item[]);
                setLoading(false);
            } else {
                setError(items.message);
                setLoading(false);
            }
        };

        fetchListing();
    }, [data]);

  /**
  * Individual Listing Component
  * Renders a single item card with edit and delete functionality
  */
    const Listing = ({ item }: { item: Item }) => {
        // Handle deletion of a listing
        const handleDelete = async () => {
            const response = await fetch(`/api/item/${item._id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                // Remove deleted item from state
                setListings((prevListings) => prevListings.filter((listing) => listing._id !== item._id));
            }
            else {
                setError('Error deleting item');
            }
        };
        return (
            <div className="p-4 bg-white dark:bg-gray-200 dark:bg-grey-100 rounded shadow-md flex flex-col justify-between" aria-label={`Listing for ${item.title}`}>
                {/* Item details section */}
                <div>
                    <h2 className="text-xl font-bold mb-2">{item.title}</h2>
                    <p className="text-gray-700">{item.description}</p>
                    <p className="text-gray-900 font-semibold mt-2">Price: ${item.price}</p>
                </div>
                {/* Action buttons section */}
                <div className="flex justify-between mt-4">
                    <Link to={`/profile/item/${item._id}`}>
                        <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded" aria-label={`Edit ${item.title}`}>Edit</button>
                    </Link>
                    <button onClick={handleDelete} className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded" aria-label={`Delete ${item.title}`}>Delete</button>
                </div>
            </div>
        );
    };

    // Toggle visibility of listings grid
    const toggleVisibility = () => {
        setIsVisible((prev) => !prev);
    };

    return (

        <div className="h-full flex flex-col items-center justify-center mb-16 ">
            {/* Header section with error message and toggle button */}
            <div className='w-full bg-hint-of-green dark:bg-light-green flex justify-center rounded-t-lg'>
                {error && <div className="text-center p-4 text-red-500" aria-label="Error message">{error}</div>}
                {listings.length > 0 &&
                    <button
                        onClick={toggleVisibility}
                        className="mt-4 mb-4 px-4 py-2 bg-blue-500 text-white rounded"
                        aria-label={isVisible ? "Hide Listings" : "Show Listings"}
                    >
                        {isVisible ? "Hide Listings" : "Show Listings"}
                    </button>}
            </div>
            {/* Listings grid section */}
            {isVisible && listings.length > 0 && (
                <div className="relative w-full p-4 bg-main-bg rounded-b-lg">
                    {/* Loading spinner */}
                    {loading && (
                        <div className="flex justify-center" aria-label="Loading">
                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                        </div>
                    )}
                    {/* Grid of listings */}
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
