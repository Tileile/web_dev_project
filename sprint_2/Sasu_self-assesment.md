## Featured item component

```js
// frontend/src/components/FeaturedItem.js
import { Link } from 'react-router-dom';
import { Item } from '../types';

import './FeaturedItem.css';

const FeaturedItem = ({ item }: { item: Item }) => {
    return (
        <Link to={`/item/${item.id}`} className="featured-item block rounded-xl bg-cover m-3 aspect-square flex-initial relative overflow-hidden" style={{ backgroundImage: "url(" + item.image + ")" }}>
            {item.price ? (<h3 className="featured-item-price absolute top-0 right-0 bg-green-700 text-white p-1 text-sm font-bold rounded-bl-lg">{item.price}€</h3>) : (null)}
            <h3></h3>
            <div className="featured-item-content max-w-full">
                <h3 className="featured-item-title relative w-max max-w-full text-xl font-bold">{item.name}</h3>
                <div className="featured-item-desc object-bottom">
                    <p className='text-sm text-ellipsis overflow-hidden max-h-20 font-medium'>{item.description}</p>
                </div>
            </div>
        </Link>
    );
}

export default FeaturedItem;
```

### Areas for improvement

1. Remove the unused `<h3>` element from the `FeaturedItem` component.
2. Alt text for the image should be added to the `FeaturedItem` component.
3. Price formatting could be used for the price display in the `FeaturedItem` component.
```js
{item.price ? (
  <h3 className="featured-item-price absolute top-0 right-0 bg-green-700 text-white p-1 text-sm font-bold rounded-bl-lg">
    {new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' }).format(item.price)}
  </h3>
) : null}
```
4. Template literals would be cleaner for string concatenation

## Search item component

```js
// frontend/src/components/search/SearchItem.tsx
import { Link } from 'react-router-dom';
import { Item } from '../../types';

const SearchItem = ({ item }: { item: Item }) => {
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
```

### Areas for improvement

1. Add `aria-label` to the `Link` for accessibility.
```js
<Link 
  to={`/item/${item.id}`} 
  aria-label={`View details for ${item.name}`}
>
```
2. Format price with `Intl.NumberFormat`
3. Improve date formatting

## Search page

```js
// frontend/src/components/search/SearchPage.tsx
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import SearchItem from "./SearchItem";
import FeaturedItem from "../FeaturedItem";
import SearchBox from "./SearchBox";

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
```

### Areas for improvement

1. Split the page into multiple components. The current `SearchPage` component is doing too much and should be split up more.
2. The search options currently do nothing and need state added for functionality.
3. Search results are currently hardcoded and should be fetched from an API.
