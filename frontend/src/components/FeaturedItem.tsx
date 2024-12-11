import { Link } from 'react-router-dom';
import { Item } from '../types';
import './FeaturedItem.css';


const FeaturedItem = ({ item }: { item: Item | null }) => {
    // if the item exists, render the item, otherwise render a skeleton loader
    if (item) {
        // render the item
        return (
            <Link to={`/item/${item._id}`} className="featured-item block rounded-xl bg-cover bg-center m-3 aspect-square flex-initial relative overflow-hidden" style={{ backgroundImage: "url(/" + encodeURI(item.images[0]) + ")" }}>
                {item.price ? (<h3 className="featured-item-price absolute top-0 right-0 bg-green-700 text-white p-1 text-sm font-bold rounded-bl-lg">{item.price}€</h3>) : (null)}
                <div className="featured-item-content w-full">
                    <h3 className="featured-item-title relative w-max max-w-full text-xl font-bold">{item.title}</h3>
                    <div className="featured-item-desc object-bottom">
                        <p className='text-sm text-ellipsis overflow-hidden h-20 font-medium'>{item.description}</p>
                    </div>
                </div>
            </Link>
        );
    } else {
        // render the skeleton loader
        return (
            <div className="featured-item block rounded-xl bg-cover m-3 aspect-square flex-initial relative overflow-hidden bg-main-bg animate-pulse"></div>
        );
    }
}

export default FeaturedItem;
