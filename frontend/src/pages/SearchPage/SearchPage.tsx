import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import SearchItem from "../../components/search/SearchItem";
import FeaturedItem from "../../components/FeaturedItem";
import SearchBox from "../../components/search/SearchBox";
import SearchPager from "../../components/search/SearchPager";
import { Item } from "../../types";
import FilterModal from "../../components/search/FilterModal";

const SearchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams(); // search parameters are stored in the URL using the react-router-dom hook
    const [gridView, setGridView] = useState(searchParams.get("grid") === "1" || false); // grid view state

    const [items, setItems] = useState<Item[]>([]); // state to store items
    const [loading, setLoading] = useState(true); // loading state
    const [error, setError] = useState<any>(null); // error state

    const itemsPerPage = 20; // number of items to show per page this should probably change between list and grid views
    const [currentPage, setCurrentPage] = useState(searchParams.get("page") ? parseInt(searchParams.get("page")!) : 1); // current page state
    const [totalPages, setTotalPages] = useState(1); // total number of pages

    // Only update the search query when it changes. This makes it so that the search results dont refresh when the query changes for example on the grid view toggle
    const [searchQuery, setSearchQuery] = useState(searchParams.get("query"));
    useEffect(() => {
        const query = searchParams.get("query");
        if (query !== searchQuery) {
            setSearchQuery(query);
            setCurrentPage(1);
        }
    }, [searchParams]);

    // Fetch items when the search parameters change or when the component mounts
    useEffect(() => {
        // set loading to true and error to null
        setLoading(true);
        setError(null);

        // fetch has to happen in an async function
        (async () => {
            try {
                // get the search parameters and remove the grid parameter as it should not be sent to the API
                const params = searchParams;
                params.delete("grid");
                params.set("limit", itemsPerPage.toString());

                // fetch the items from the API
                const res = await fetch(`/api/search?` + params);

                // if the response is ok, parse the data
                if (res.ok) {
                    const data = await res.json();

                    // calculate the total number of pages and set the total pages state
                    const pages = Math.ceil(data.totalItems / itemsPerPage);
                    setTotalPages(pages);
                    if (currentPage > pages) {
                        setCurrentPage(pages);
                        return;
                    }

                    // set the items state
                    setItems(data.items);
                } else {
                    // if the response is not ok, parse the error and set the error state
                    const err = await res.json();
                    setError(err.message);
                }
            } catch (e) {
                // if an error occurs, log the error and set the error state
                console.error(e);
                setError("An error occurred while fetching items");
            } finally {
                // set loading to false at the end
                setLoading(false);
            }
        })();
    }, [searchParams]);

    // render the contents to a temporary variable
    let content;

    if (loading) {
        if (gridView) {
            content = [...Array(itemsPerPage)].map((_, i) => <FeaturedItem key={i} item={null} />);
        } else {
            content = [...Array(itemsPerPage)].map((_, i) => <SearchItem key={i} item={null} />);
        }
    } else {
        if (items.length === 0) {
            content =
                <div className="text-center py-10">
                    <p>No items found with the current parameters</p>
                </div>;
        } else {
            if (gridView) {
                content = items.map((item, i) => <FeaturedItem key={i} item={item} />);
            } else {
                content = items.map((item, i) => <SearchItem key={i} item={item} />);
            }
        }
    }

    // if an error occurs, render the error message
    if (error) {
        content = <p>Error: {error.message}</p>;
    }

    // function to update the sort order
    const updateSort = (newSort: string) => {
        // split the sort setting we get from the select into a seperate sortBy and sortOrder
        const [sortBy, sortOrder] = newSort.split("-");

        // update the search parameters and set the search params state
        searchParams.set("sortBy", sortBy);
        searchParams.set("sortOrder", sortOrder);
        setSearchParams(searchParams);
    }

    // function to update the grid view mode
    const updateGridMode = (grid: boolean) => {
        // update the search parameters and set the search params
        searchParams.set("grid", grid ? "1" : "0");
        setSearchParams(searchParams);
        setGridView(grid);
    }

    // state to manage the filter modal
    const [modalOpen, setModalOpen] = useState(false);

    // render the component
    return (
        <div>
            <FilterModal isOpen={modalOpen} setIsOpen={setModalOpen} />

            {/* searchbar, filters and sort options */}
            <div className="container mx-auto bg-accent-bg dark:bg-avg-green rounded-2xl p-5 mt-10 flex justify-between md:gap-x-10 lg:gap-x-20 flex-col-reverse md:flex-row">
                <div className="flex flex-wrap gap-6 pt-2 md:pt-0">
                    {/* filters button */}
                    <button className="bg-white rounded-2xl px-3" onClick={() => setModalOpen(true)}>Filters</button>

                    {/* sort options */}
                    <select className="bg-white rounded-2xl px-3" onChange={(e) => updateSort(e.target.value)} value={searchParams.get("sortBy") + "-" + searchParams.get("sortOrder")}>
                        <option value="createdAt-desc">Newest</option>
                        <option value="createdAt-asc">Oldest</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="views-asc">Views: Low to High</option>
                        <option value="views-desc">Views: High to Low</option>
                        <option value="title-asc">Title: A to Z</option>
                        <option value="title-desc">Title: Z to A</option>
                    </select>

                    {/* grid view toggle */}
                    <div className="flex">
                        <button className={"rounded-l-2xl pl-3 pr-2 " + (!gridView ? "bg-gray-300" : "bg-white")} onClick={() => updateGridMode(false)}>
                            <i className="fa fa-bars"></i>
                        </button>
                        <button className={"rounded-r-2xl pr-3 pl-2 " + (gridView ? "bg-gray-300" : "bg-white")} onClick={() => updateGridMode(true)}>
                            <i className="fa fa-th"></i>
                        </button>
                    </div>
                </div>

                {/* search box */}
                <SearchBox query={searchQuery} />
            </div>

            {/* main page content */}
            <div className={"container mx-auto bg-accent-bg dark:bg-avg-green rounded-2xl my-5 py-2.5 " + (gridView ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 px-2.5" : "")}>
                {content}
            </div>

            {/* pager */}
            <SearchPager currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages} />
        </div>
    );
}

export default SearchPage;