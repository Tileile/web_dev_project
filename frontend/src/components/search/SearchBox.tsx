import { FormEvent, useState } from 'react';
import { useNavigate } from "react-router-dom";

const SearchBox = ({ query }: { query: string | null }) => {
    const [searchQuery, setSearchQuery] = useState(query || '');
    const navigate = useNavigate();

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();

        if (searchQuery.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
        }
    };

    return (
        <form className='flex flex-1' onSubmit={(e) => handleSearch(e)}>
            <input
                className="w-full rounded-l-2xl pl-3"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="bg-gray-300 rounded-r-2xl pr-1" type='submit'>
                <i className="fa fa-search p-2"></i>
            </button>
        </form>
    )
}

export default SearchBox;