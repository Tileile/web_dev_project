import Header from "../Header"
import Footer from "../Footer"
import SearchBar from "../searchBar/SearchBar"
import FeaturedItem from "../FeaturedItem"


const Home: React.FC = () => {

    return (
        <div>
            <>
                <SearchBar />
                <div className='flex flex-wrap container mx-auto justify-center'>
                    {[...Array(10)].map((_, i) =>
                        <FeaturedItem title={"Example Item " + (i + 1)} img={"https://picsum.photos/300?random=" + i} href='' price="100€" desc="Lorem ipsum dolor sit amet consectetur adipisicing elit. At accusantium quam dolores quasi praesentium ipsum a quia debitis doloremque unde nihil aliquam et voluptatum, quidem eveniet porro temporibus nobis odit!" />
                    )}
                </div>
            </>
        </div>
    )
}

export default Home
