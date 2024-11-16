import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SearchBar = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
        }
    };

    return (
        
        <div className="flex flex-wrap container mx-auto justify-center rounded-[1rem] bg-light-green p-[1rem] mt-[1rem]">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css"></link>
            <input
                className="ml-auto rounded-l-[1rem] pl-1"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
                className="bg-white rounded-r-[1rem] pr-1 bg-gray-100"
                onClick={handleSearch}
            >
                <i className="fa fa-search p-2"></i>
            </button>
        </div>
    );
};

export default SearchBar;
