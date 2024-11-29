import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import SearchItem from "../../components/search/SearchItem";
import FeaturedItem from "../../components/FeaturedItem";
import SearchBox from "../../components/search/SearchBox";
import { Item } from "../../types";

const SearchPage = () => {
    const [searchParams, _] = useSearchParams();
    const [sort, setSort] = useState("createdAt-desc");
    const [gridView, setGridView] = useState(false);

    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<any>(null);

    const itemsPerPage = 20;
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        setLoading(true);
        setError(null);
        (async () => {
            try {
                const [sortBy, sortOrder] = sort.split("-");

                const res = await fetch(`/api/search?${searchParams.get("query")}&sortOrder=${sortOrder}&sortBy=${sortBy}&limit=${itemsPerPage}&page=${currentPage}`);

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
    }, [searchParams, sort, currentPage]);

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

    return (
        <div>
            <div className="container mx-auto bg-light-green rounded-2xl p-5 mt-10 flex justify-between md:gap-x-10 lg:gap-x-20 flex-col-reverse md:flex-row">
                <div className="flex pt-2 md:pt-0">
                    <button className="bg-white rounded-2xl px-3">Filters</button>

                    <select className="bg-white rounded-2xl px-3 mx-5" onChange={(e) => setSort(e.target.value)}>
                        <option value="createdAt-desc">Newest</option>
                        <option value="createdAt-asc">Oldest</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        {/* <option value="title-a">Title: A to Z</option>
                        <option value="title-z">Title: Z to A</option> */}
                    </select>

                    <button className={"rounded-l-2xl pl-3 pr-2 " + (!gridView ? "bg-gray-300" : "bg-white")} onClick={() => setGridView(false)}>
                        <i className="fa fa-bars"></i>
                    </button>
                    <button className={"rounded-r-2xl pr-3 pl-2 " + (gridView ? "bg-gray-300" : "bg-white")} onClick={() => setGridView(true)}>
                        <i className="fa fa-th"></i>
                    </button>
                </div>

                <SearchBox query={searchParams.get("query")} />
            </div>

            <div className={"container mx-auto bg-light-green rounded-2xl my-5 py-2.5 " + (gridView ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 px-2.5" : "")}>
                {content}
            </div>

            {totalPages > 1 &&
                <div className="container mx-auto bg-light-green rounded-2xl my-5 py-5 text-center overflow-x-scroll">
                    {Array.from({ length: totalPages }, (_, i) => {
                        const page = i + 1;
                        const isCurrentPage = page === currentPage;
                        const isNearCurrentPage = Math.abs(page - currentPage) <= 2;
                        const isFirstPage = page === 1;
                        const isLastPage = page === totalPages;

                        if (isCurrentPage || isNearCurrentPage || isFirstPage || isLastPage) {
                            return (
                                <button
                                    key={i}
                                    className={`bg-white rounded-2xl px-3 mx-1 box-content border-box border-2 ${isCurrentPage ? "font-bold border-dark-green " : "border-transparent"}`}
                                    onClick={() => setCurrentPage(page)}
                                >
                                    {page}
                                </button>
                            );
                        }

                        if (page === currentPage - 3 || page === currentPage + 3) {
                            return <span key={i} className="mx-1">...</span>;
                        }

                        return null;
                    })}
                </div>
            }
        </div >
    );
}

export default SearchPage;