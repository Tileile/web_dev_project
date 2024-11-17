import Header from "../Header"
import Footer from "../Footer"
import SearchBar from "../search/SearchBar"
import FeaturedItem from "../FeaturedItem"


const Home: React.FC = () => {

    return (
        <div>
            <>
                <SearchBar />
                <div className='flex flex-wrap container mx-auto justify-center'>
                    {[...Array(10)].map((_, i) =>
                        <FeaturedItem key={i} item={{
                            id: i,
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
