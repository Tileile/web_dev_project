import { Link } from 'react-router-dom';

interface SearchItem {
    id: number;
    name: string;
    location: string;
    description: string;
    price: number;
    image: string;
    date: Date;
}

const SearchItem = ({ item }: { item: SearchItem }) => {
    return (
        <Link to={`/item/${item.id}`} className='flex flex-wrap py-5 mx-5 my-2.5 bg-main-bg rounded-2xl'>
            <div className="searchitem-info flex-1 px-5">
                <div className='mb-1'>
                    <h3 className='inline text-2xl'>{item.name}</h3>
                    <p className='float-right text-2xl'>{item.price}€</p>
                </div>
                <h4 className='text-sm text-dark-green'>{item.location}</h4>
                <p>{item.description}</p>
            </div>
            <div className="searchitem-image px-5 w-full sm:w-60 md:w-96">
                <img className='rounded-xl mt-5 sm:mt-0 aspect-[3/2] w-full' src={item.image} alt={item.name} />
                <p className='w-full text-center'>Posted: <span>{item.date.toDateString()}</span></p>
            </div>
        </Link >
    )
}

export default SearchItem;