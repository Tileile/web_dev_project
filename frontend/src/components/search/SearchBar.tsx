import SearchBox from "./SearchBox";

const SearchBar = () => {
    return (
        <div className="flex container mx-auto justify-end rounded-t-2xl bg-hint-of-green dark:bg-light-green p-[1rem] mt-[1rem]">
            <SearchBox query="" />
        </div>
    );
};

export default SearchBar;
