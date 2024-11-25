import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import SearchItem from "../../components/search/SearchItem";
import FeaturedItem from "../../components/FeaturedItem";
import SearchBox from "../../components/search/SearchBox";

const SearchPage = () => {
    const [searchParams, _] = useSearchParams();
    const [sort, setSort] = useState("new");
    const [gridView, setGridView] = useState(false);

    const items = [...Array(100)].map((_, i) => {
        return {
            id: i + 1,
            name: "Example Item " + (i + 1),
            location: "Example Location",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!",
            price: 100,
            image: "https://picsum.photos/1000?random=" + i,
            date: new Date()
        }
    });

    let pageitems;
    if (items.length === 0) {
        pageitems = <p>No items found</p>;
    } else {
        if (gridView) {
            pageitems = items.map((item, i) => <FeaturedItem key={i} item={item} />);
        } else {
            pageitems = items.map((item, i) => <SearchItem key={i} item={item} />);
        }
    }

    return (
        <div>
            <div className="container mx-auto bg-light-green rounded-2xl p-5 mt-10 flex justify-between md:gap-x-20">
                <div className="flex">
                    <button className="bg-white rounded-2xl px-3">Filters</button>

                    <select className="bg-white rounded-2xl px-3 mx-5" onChange={(e) => setSort(e.target.value)}>
                        <option value="new">Newest</option>
                        <option value="old">Oldest</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="title-a">Title: A to Z</option>
                        <option value="title-z">Title: Z to A</option>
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
                {pageitems}
            </div>
        </div >
    );
}

export default SearchPage;