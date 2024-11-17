import { Link } from 'react-router-dom';
import './FeaturedItem.css';

const FeaturedItem = ({ title, desc, img, href, price }: { title: string, desc: string, img: string, href: string, price: string | null }) => {
    return (
        <Link to={href} className="featured-item block rounded-xl bg-cover m-3 aspect-square min-w-40 md:min-w-48 lg:min-w-64 flex-initial relative overflow-hidden" style={{ backgroundImage: "url(" + img + ")" }}>
            {price ? (<h3 className="featured-item-price absolute top-0 right-0 bg-green-700 text-white p-1 text-sm font-bold rounded-bl-lg">{price}</h3>) : (null)}
            <h3></h3>
            <div className="featured-item-content max-w-full">
                <h3 className="featured-item-title relative w-max max-w-full text-xl font-bold">{title}</h3>
                <div className="featured-item-desc object-bottom">
                    <p className='text-sm text-ellipsis overflow-hidden max-h-20 font-medium'>{desc}</p>
                </div>
            </div>
        </Link>
    );
}

export default FeaturedItem;
