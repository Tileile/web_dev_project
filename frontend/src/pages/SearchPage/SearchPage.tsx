import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import SearchItem from "../../components/search/SearchItem";
import FeaturedItem from "../../components/FeaturedItem";
import SearchBox from "../../components/search/SearchBox";
import SearchPager from "../../components/search/SearchPager";
import { Item } from "../../types";
import FilterModal from "../../components/search/FilterModal";

const SearchPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [gridView, setGridView] = useState(searchParams.get("grid") === "1" || false);

    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);

    const itemsPerPage = 20;
    const [currentPage, setCurrentPage] = useState(searchParams.get("page") ? parseInt(searchParams.get("page")!) : 1);
    const [totalPages, setTotalPages] = useState(1);

    // Only update the search query when it changes. This makes it so that the search results dont refresh when the query changes for example on the grid view toggle
    const [searchQuery, setSearchQuery] = useState(searchParams.get("query"));
    useEffect(() => {
        const query = searchParams.get("query");
        if (query !== searchQuery) {
            setSearchQuery(query);
            setCurrentPage(1);
        }
    }, [searchParams]);

    useEffect(() => {
        setLoading(true);
        setError(null);
        (async () => {
            try {
                const params = searchParams;
                params.delete("grid");
                params.set("limit", itemsPerPage.toString());

                const res = await fetch(`/api/search?` + params);

                if (res.ok) {
                    const data = await res.json();

                    const pages = Math.ceil(data.totalItems / itemsPerPage);
                    setTotalPages(pages);
                    if (currentPage > pages) {
                        setCurrentPage(pages);
                        return;
                    }

                    setItems(data.items);
                } else {
                    const err = await res.json();
                    setError(err.message);
                }
            } catch (e) {
                console.error(e);
                setError("An error occurred while fetching items");
            } finally {
                setLoading(false);
            }
        })();
    }, [searchParams]);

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

    if (error) {
        content = <p>Error: {error.message}</p>;
    }

    const updateSort = (newSort: string) => {
        const [sortBy, sortOrder] = newSort.split("-");

        searchParams.set("sortBy", sortBy);
        searchParams.set("sortOrder", sortOrder);
        setSearchParams(searchParams);
    }

    const updateGridMode = (grid: boolean) => {
        searchParams.set("grid", grid ? "1" : "0");
        setSearchParams(searchParams);
        setGridView(grid);
    }

    const [modalOpen, setModalOpen] = useState(false);

    return (
        <div>
            <FilterModal isOpen={modalOpen} setIsOpen={setModalOpen} />
            <div className="container mx-auto bg-accent-bg dark:bg-avg-green rounded-2xl p-5 mt-10 flex justify-between md:gap-x-10 lg:gap-x-20 flex-col-reverse md:flex-row">
                <div className="flex flex-wrap gap-6 pt-2 md:pt-0">
                    <button className="bg-white rounded-2xl px-3" onClick={() => setModalOpen(true)}>Filters</button>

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

                    <div className="flex">
                        <button className={"rounded-l-2xl pl-3 pr-2 " + (!gridView ? "bg-gray-300" : "bg-white")} onClick={() => updateGridMode(false)}>
                            <i className="fa fa-bars"></i>
                        </button>
                        <button className={"rounded-r-2xl pr-3 pl-2 " + (gridView ? "bg-gray-300" : "bg-white")} onClick={() => updateGridMode(true)}>
                            <i className="fa fa-th"></i>
                        </button>
                    </div>
                </div>

                <SearchBox query={searchQuery} />
            </div>

            <div className={"container mx-auto bg-accent-bg dark:bg-avg-green rounded-2xl my-5 py-2.5 " + (gridView ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 px-2.5" : "")}>
                {content}
            </div>

            <SearchPager currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages} />
        </div>
    );
}

export default SearchPage;