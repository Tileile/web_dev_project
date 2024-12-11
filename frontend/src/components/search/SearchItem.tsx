import { Link } from 'react-router-dom';
import { Item } from '../../types';

const SearchItem = ({ item }: { item: Item | null }) => {
    // if the item exists, render the item, otherwise render a skeleton loader
    if (item) {
        // render the item
        return (
            <Link to={`/item/${item._id}`} className='flex flex-wrap py-5 mx-5 my-2.5 bg-main-bg dark:bg-accent-bg rounded-2xl'>
                <div className="searchitem-info flex-1 px-5">
                    <div className='mb-1'>
                        <h3 className='inline text-2xl'>{item.title}</h3>
                        <p className='float-right text-2xl'>{item.price}€</p>
                    </div>
                    <h4 className='text-sm text-dark-green'>{item.region}</h4>
                    <p>{item.description}</p>
                </div>
                <div className="searchitem-image px-5 w-full sm:w-60 md:w-96">
                    <img className='rounded-xl mt-5 sm:mt-0 aspect-[3/2] w-full' src={item.images[0]} alt={item.title} />
                    <p className='w-full text-center'>Posted: <span>{new Date(item.createdAt).toDateString()}</span></p>
                </div>
            </Link >
        )
    } else {
        // render the skeleton loader
        return (
            <div className='flex flex-wrap py-5 mx-5 my-2.5 bg-main-bg rounded-2xl'>
                <div className='flex flex-wrap w-full animate-pulse'>
                    <div className="searchitem-info flex-1 px-5">
                        <div className='mb-1'>
                            <h3 className='inline-block text-2xl h-6 w-48 my-1 bg-light-green rounded-2xl'></h3>
                            <p className='float-right text-2xl h-6 w-20 my-1 bg-light-green rounded-2xl'></p>
                        </div>
                        <h4 className='text-sm text-dark-green my-0.5 h-3.5 w-20 bg-light-green rounded-2xl'></h4>
                        <p className='h-4 w-full my-1 bg-light-green rounded-2xl'></p>
                    </div>
                    <div className="searchitem-image px-5 w-full sm:w-60 md:w-96">
                        <div className='rounded-xl mt-5 sm:mt-0 aspect-[3/2] w-full bg-light-green' />
                        <p className='w-full text-center mx-auto my-1 h-4 w-48 bg-light-green rounded-2xl'></p>
                    </div>
                </div>
            </div >
        );
    }
}

export default SearchItem;