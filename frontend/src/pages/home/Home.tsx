import SearchBar from "../../components/search/SearchBar"
import FeaturedItem from "../../components/FeaturedItem"
import { useEffect, useState } from "react"
import { Item } from "../../types"


const Home: React.FC = () => {
    const [items, setItems] = useState<Item[] | null[]>(Array(10).fill(null))

    useEffect(() => {
        (async () => {
            const featuredItems = await fetch('/api/search')
            const res = await featuredItems.json()
            setItems(res.items)
        })();
    }, [])

    return (
        <div>
            <SearchBar />
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 container mx-auto bg-hint-of-green dark:bg-light-green mb-2 rounded-b-2xl'>
                {items.map((item, i) =>
                    <FeaturedItem key={i} item={item} />
                )}
            </div>
        </div>
    )
}

export default Home
