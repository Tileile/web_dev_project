import { useState } from 'react';
import { useNavigate } from "react-router-dom";

const SearchBox = ({ query }: { query: string | null }) => {
    const [searchQuery, setSearchQuery] = useState(query || '');
    const navigate = useNavigate();

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
        }
    };

    return (
        <div className='flex flex-1'>
            <input
                className="w-full rounded-l-2xl pl-3"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
                // TODO: should this use the same color as other buttons so it is clearly a button?
                className="bg-white rounded-r-2xl pr-1 bg-gray-100"
                onClick={handleSearch}
            >
                <i className="fa fa-search p-2"></i>
            </button>
        </div>
    )
}

export default SearchBox;