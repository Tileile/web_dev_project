import SearchBar from "../../components/search/SearchBar"
import FeaturedItem from "../../components/FeaturedItem"


const Home: React.FC = () => {

    return (
        <div>
            <>
                <SearchBar />
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 container mx-auto'>
                    {[...Array(10)].map((_, i) =>
                        <FeaturedItem key={i} item={{
                            id: i+1,
                            name: "Example Item " + (i + 1),
                            location: "helsinki",
                            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!",
                            price: 100,
                            image: "https://picsum.photos/300?random=" + i,
                            date: new Date(),
                        }} />
                    )}
                </div>
            </>
        </div>
    )
}

export default Home
