import React from "react";
import { useSearchParams } from "react-router-dom";

const SearchPager = ({ currentPage, setCurrentPage, totalPages }: { currentPage: number, setCurrentPage: React.Dispatch<number>, totalPages: number }) => {
    const [searchParams, setSearchParams] = useSearchParams(); // use the searchparams hook to manage URL search params

    // function to set the current page
    const setPage = (page: number) => {
        // set the given state
        setCurrentPage(page);

        // update the URL search params
        searchParams.set("page", page.toString());
        setSearchParams(searchParams);
    }

    // render the component
    return (
        <>
            {/* render nothing when there is only one page */}
            {totalPages > 1 &&
                <div className="container mx-auto bg-light-green rounded-2xl my-5 py-5 text-center">
                    {Array.from({ length: totalPages }, (_, i) => {
                        const page = i + 1;
                        const isCurrentPage = page === currentPage;
                        const isNearCurrentPage = Math.abs(page - currentPage) <= 2;
                        const isFirstPage = page === 1;
                        const isLastPage = page === totalPages;

                        // render the page buttons dynamically depending on the current page and page count
                        if (isCurrentPage || isNearCurrentPage || isFirstPage || isLastPage) {
                            return (
                                <button
                                    key={i}
                                    className={`bg-white rounded-2xl px-3 mx-1 box-content border-box border-2 ${isCurrentPage ? "font-bold border-dark-green " : "border-transparent"}`}
                                    onClick={() => setPage(page)}
                                    aria-current={isCurrentPage ? "page" : undefined}
                                    aria-label={`Page ${page}`}
                                >
                                    {page}
                                </button>
                            );
                        }

                        if (page === currentPage - 3 || page === currentPage + 3) {
                            return <span key={i} aria-hidden="true" className="mx-1">...</span>;
                        }

                        return null;
                    })}
                </div>
            }
        </>
    )
}

export default SearchPager;
