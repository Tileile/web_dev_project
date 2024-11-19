import React, { useState, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';

// Eli title, description, price, category, condition, image, tags

interface Listing {
    title: string;
    description: string;
    price: string;
    category: string;
    condition: string;
    image: string;
    tags: string[];
}

type Action = 
    | { type: 'SET_TITLE'; payload: string }
    | { type: 'SET_DESCRIPTION'; payload: string }
    | { type: 'SET_PRICE'; payload: string }
    | { type: 'SET_CATEGORY'; payload: string }
    | { type: 'SET_CONDITION'; payload: string }
    | { type: 'SET_IMAGE'; payload: string }
    | { type: 'SET_TAGS'; payload: string[] }
    | { type: 'ADD_TAG'; payload: string }
    | { type: 'REMOVE_TAG'; payload: string }
    | { type: 'RESET' };

    const initialState: Listing = {
        title: "",
        description: "",
        price: "",
        category: "",
        condition: "",
        image: "",
        tags: []
    };

    const reducer = (state: Listing, action: Action): Listing => {
        switch (action.type) {
            case 'SET_TITLE':
                return { ...state, title: action.payload };
            case 'SET_DESCRIPTION':
                return { ...state, description: action.payload };
            case 'SET_PRICE':
                return { ...state, price: action.payload };
            case 'SET_CATEGORY':
                return { ...state, category: action.payload };
            case 'SET_CONDITION':
                return { ...state, condition: action.payload };
            case 'SET_IMAGE':
                return { ...state, image: action.payload };
            case 'SET_TAGS':
                return { ...state, tags: action.payload };
            case 'ADD_TAG':
                return { ...state, tags: [...state.tags, action.payload] };
            case 'REMOVE_TAG':
                return { ...state, tags: state.tags.filter(tag => tag !== action.payload) };
            case 'RESET':
                return initialState;
            default:
                return state;
        }
    };

    export default function MakeAListing() {

        const [isSubmitted, setIsSubmitted] = useState(false);
        const [state, dispatch] = useReducer(reducer, initialState);
        const navigate = useNavigate();

        const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
            e.preventDefault();

            if (!state.title || !state.description || !state.price || !state.category || !state.condition ) {
                alert("Please fill in all fields"); // Tämä nyt vaan tässä vaiheessa, pitää tehdä joku custom viesti
                return;
            }
            console.log('Listing created', state);
            
            setIsSubmitted(true);// Tätä voi vähän säätää, mutta tässä vaiheessa halutaan vaan varmistaa, että printtaa jotain
            
            setTimeout(() => {
                alert("Listing created!");
                navigate('/');
            }, 2000);
        };

        const handleClose = () => {
            navigate('/');
        };

        return (
            <div className='flex flex-col justify-center bg-light-green items-center md:my-[150px] py-9 w-full h-full'>
                  
                <div className='flex flex-col relative bg-accent-bg shadow-2xl border border-4 border-dark-green p-4 md:p-8 w-full md:w-1/2 max-w-[90%] space-around justify-center items-center'>

                <h2 className='font-bold text-2xl '>
                    {isSubmitted ? "Listing created!" : "Create a listing"}
                </h2> 
                
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-1 font-bold w-full space-around">
                        <div  className='flex flex-wrap gap-4 flex-col md:flex-row space-between justify-center items-center'>

                            <div id="imageContainer" className='md:mx-10 p-4 md:p-10 border border-2 border-black rounded-lg w-64 aspect-square overflow-hidden flex items-center justify-center'>
                                {/*<img src={state.image} alt="Product" className='w-full h-full object-cover'/>*/}
                                <button className='border border-2 border-slate-500 bg-slate-300 hover:bg-slate-400 rounded-lg p-1 shadow-md'>Upload</button>
                            </div>

                            <div id="input-fieldit" className='flex flex-col gap-4 w-full md:w-1/2'>
                                <div className='flex flex-col'>
                                    <label htmlFor="Title"  className='text-base md:text-lg py-1'>Title</label>
                                    <input className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                    type="text"
                                    placeholder='Add title'
                                    value={state.title}
                                    onChange={(e) => dispatch({ type: 'SET_TITLE', payload: e.target.value })}
                                    />
                                </div>

                                <div className='flex flex-col py-1'>
                                    <label htmlFor="Price"  className='text-base md:text-lg py-1'>Price</label>
                                    <input className='text-base md:text-lg p-1 border border-dark-green rounded w-full' type="text"
                                        placeholder='0,00'
                                        value={state.price}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            if (/^\d*[.,]?\d*$/.test(value)) {
                                                // const converted = value.replace(',', '.');
                                                dispatch({ type: 'SET_PRICE', payload: value});}
                                                }}
                                    />
                                </div>

                                <div className='flex flex-col py-1'>
                                    <label  className='text-base md:text-lg py-1' htmlFor="Category">Category</label>
                                    <input  className='text-base md:text-lg p-1 border border-dark-green rounded w-full' type="text"
                                    placeholder='category'
                                    value={state.category}
                                    onChange={(e) => dispatch({ type: 'SET_CATEGORY', payload: e.target.value})} 
                                    />
                                </div>

                                <div className='flex flex-col py-1'>
                                    <label className='text-base md:text-lg py-1' htmlFor="Condition">Condition</label>
                                    <input className='text-base md:text-lg p-1 border border-dark-green rounded w-full' type="text"
                                    placeholder='Perfect, Good, Fair, Poor'
                                    value={state.condition}
                                    onChange={e => dispatch({ type: 'SET_CONDITION', payload: e.target.value})}
                                    />
                                </div>

                                <div className='flex flex-col py-1'>
                                    <label className='text-base md:text-lg py-1' htmlFor="Tag">Tags</label>
                                    <input className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                    type="text"
                                    placeholder="Add Tag"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                        if (e.currentTarget.value.trim() !== '') {
                                            dispatch({ type: 'ADD_TAG', payload: e.currentTarget.value.trim() });
                                            e.currentTarget.value = ''; // Clear the input
                                        }
                                    }           
                                    }}
                                    />
                                </div>

                                <div className='p-1 flex flex-wrap overflow-hidden'>
                                    {state.tags.map((tag, index) => (
                                        <span className='p-1 border border-1 border-black rounded-lg m-1   ' key={index}>
                                        {tag} 
                                        <button
                                            type="button"
                                            onClick={() => dispatch({ type: 'REMOVE_TAG', payload: tag })}
                                        >
                                            &times;
                                        </button>
                                        </span>
                                        ))}
                                </div>

                            </div>
                        </div>

                            <div className='flex flex-col py-1'>
                                <label className='text-base md:text-lg py-2 md:py-4'  htmlFor="Description">Description</label>
                                <textarea className='p-5'
                                placeholder="Add description"
                                value={state.description}
                                onChange={(e) => dispatch({ type: 'SET_DESCRIPTION', payload: e.target.value})} 
                                />
                            </div>

                            <div id="napit" className='flex gap-2 justify-center'>
                                <button type="submit" className='bg-green-300 text-dark-green hover:text-main-bg px-4 py-2 rounded hover:bg-green-500'>Create Listing</button>
                        
                                <button type="button" onClick={handleClose} className='bg-slate-200 hover:bg-slate-400 px-4 py-2'>
                                    Cancel
                                </button>
                            </div>

                            

                        </form>

            </div>
        </div>
        );
    }








/*
interface ListingProps {
    isOpen: boolean;
    onClose: () => void;
    // onSubmit
}
    

export default function MakeAListing({ isOpen, onClose }: ListingProps) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    // const [category, setCategory] = useState("");
    // const [subCategory1, setSubCategory] = useState("");
    // const [subCategory2, setSubCategory] = useState("");
    const [condition, setCondition] = useState("");
    const [image, setImage] = useState("");
    const [tags, setTag] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState("");
    
    const [formValid, setFormValid] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const listing = {
            title,
            description,
            price,
            condition,
            image,
            tags
        };

        console.log(listing);

        setIsSubmitted(true);

        setTitle("");
        setDescription("");
        setPrice("");
        setCondition("");
        setImage("");
        setTag([]);

        setTimeout(() => {
            setIsSubmitted(false);
            onClose();
        }, 2000);
    }

    const addTag = () => {
        if (tagInput.trim() !== "") {
            setTag(prevTags => [...prevTags, tagInput.trim()]);
            setTagInput("");
        }
    }

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black opacity-50" onClick={onClose}></div>
                <div className="relative bg-accent-bg rounded-md shadow-lg p-6 w-full max-w-md">
                <h2 className='text-2xl'>
                    {isSubmitted ? "Listing created!" : "Create a listing"}
                </h2>
                <form onSubmit={onSubmit}>
                    <div>
                        <label htmlFor="Title"> Title: </label>
                        <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={e => setTitle(e.target.value)} />
                    </div>

                    <div>
                        <label htmlFor="description"> Description: </label>
                        <input
                        type="text"
                        id="description"
                        value={description}
                        onChange={e => setDescription(e.target.value)} />
                    </div>

                    <div>
                        <label htmlFor="price"> Price: </label>
                        <input
                        type="text"
                        id="price"
                        value={price}
                        onChange={e => setPrice(e.target.value)} />
                    </div>

                    <div>
                        <label htmlFor="condition"> Condition: </label>
                        <input
                        type="text"
                        id="condition"
                        value={condition}
                        onChange={e => setCondition(e.target.value)} />
                    </div>

                    <div>
                        <label htmlFor="image"> Image: </label>
                        <input
                        type="text"
                        id="image"
                        value={image}
                        onChange={e => setImage(e.target.value)} />
                    </div>

                    
                    <div>
                        <label htmlFor="tags"> Tags: </label>
                        <div>
                            <input
                                type="text"
                                id="tags"
                                value={tags}
                                onChange={e => setTagInput(e.target.value)}
                                placeholder="Add a tag" 
                                />
                        <button 
                        type="button"
                        onClick={addTag}
                        >+</button>
                    </div>
                    <div>
                        {tags.map((tag, index) => (
                            <span key={index}
                            className="tag mr-2 mb-2 inline-block p-1 bg-light-green rounded-xl">
                                {tag}
                            </span>
                        ))}
                    </div>
                        
                    </div>
                    
                    <button
                    type="submit"
                    disabled={!formValid}
                    >Create!</button>
                </form>
                <button
                className="absolute top-2 right-2 text-2xl text-gray-500 hover:text-black"
                onClick={onClose}>
                    &times;
                </button>
                </div>
            
        </div>
    )


}

*/