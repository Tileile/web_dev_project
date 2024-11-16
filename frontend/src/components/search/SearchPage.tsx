import SearchItem from "./SearchItem";

const SearchPage = () => {
    return (
        <div>
            <div className="container mx-auto bg-main-bg rounded-xl p-5 mt-10">
                <p>todo: searchbar & filter</p>
            </div>

            <div className="container mx-auto">
                {[...Array(10)].map((_, i) =>
                    <SearchItem key={i} item={{
                        id: 0,
                        name: "Example Item " + (i + 1),
                        location: "Example Location",
                        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!",
                        price: 100,
                        image: "https://picsum.photos/1000?random=" + i,
                        date: new Date()
                    }} />
                )}
            </div>
        </div>
    );
}

export default SearchPage;