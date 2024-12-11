import { FormEvent, useState } from 'react';
import { useNavigate, useSearchParams } from "react-router-dom";

const SearchBox = ({ query }: { query: string | null }) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState(searchParams.get("query") || query || '');
    const navigate = useNavigate();

    // handle the search form submission
    const handleSearch = (e: FormEvent) => {
        e.preventDefault();

        // if the query param is already in the URL, update it
        if (searchParams.has("query")) {
            searchParams.set("query", searchQuery);
            setSearchParams(searchParams);
        } else {
            navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
        }
    };

    return (
        <form className='flex flex-1 border border-black rounded-2xl' onSubmit={(e) => handleSearch(e)}>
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