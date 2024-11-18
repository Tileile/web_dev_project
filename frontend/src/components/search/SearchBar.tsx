import SearchBox from "./SearchBox";

const SearchBar = () => {
    return (
        <div className="flex container mx-auto justify-end rounded-2xl bg-light-green p-[1rem] mt-[1rem]">
            <SearchBox query="" />
        </div>
    );
};

export default SearchBar;
