import React, { useState, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';

// Eli title, description, price, category, condition, image, tags

interface Listing {
    title: string;
    description: string;
    price: number;
    category: string;
    condition: string;
    image: string;
    tags: string[];
}

type Action = 
    | { type: 'SET_TITLE'; payload: string }
    | { type: 'SET_DESCRIPTION'; payload: string }
    | { type: 'SET_PRICE'; payload: number }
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
        price: 0,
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

            if (!state.title || !state.description || !state.price || !state.category || !state.condition || !state.image) {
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
            <div>
                <h2>
                    {isSubmitted ? "Listing created!" : "Create a listing"}
                </h2>
                <form onSubmit={handleSubmit}>
                    <input type="text"
                    placeholder='Title'
                    value={state.title}
                    onChange={(e) => dispatch({ type: 'SET_TITLE', payload: e.target.value })}
                    />

                    <input type="text"
                    placeholder="description"
                    value={state.description}
                    onChange={(e) => dispatch({ type: 'SET_DESCRIPTION', payload: e.target.value})} 
                    />

                    <input type="text"
                    placeholder='price'
                    value={state.price}
                    onChange={(e) => dispatch({ type: 'SET_PRICE', payload: Number(e.target.value)})}
                    />

                    <input type="text"
                    placeholder='category'
                    value={state.category}
                    onChange={(e) => dispatch({ type: 'SET_CATEGORY', payload: e.target.value})} 
                    />

                    <input type="text"
                    placeholder='condition'
                    value={state.condition}
                    onChange={e => dispatch({ type: 'SET_CONDITION', payload: e.target.value})}
                    />

                    <input
                    type="text"
                    placeholder="Image URL"
                    value={state.image}
                    onChange={(e) => dispatch({ type: 'SET_IMAGE', payload: e.target.value })}
                    />

                    <input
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

                    <div>
                    {state.tags.map((tag, index) => (
                    <span key={index}>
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

                    <button type="submit">Create Listing</button>

                    <button type="button" onClick={handleClose}>
                        Cancel
                    </button>

                </form>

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