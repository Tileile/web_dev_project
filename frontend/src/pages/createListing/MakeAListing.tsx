import React, { useState, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../hooks/useAuthContext';
import { Item } from '../../types';

// Eli title, description, price, category, condition, image, tags

interface Listing {
    seller_name: string;
    seller_id: string | undefined;
    title: string;
    description: string;
    price: number;
    mainCategory: string;
    subCategory1: string;
    subCategory2: string;
    condition: string;
    image: string;
    tags: string[];
}

type Category = {
    name: string;
    subcategories: SubCategory[];
}

type SubCategory = {
    name: string;
    subcategories2: SubCategory[];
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
    seller_name: "",
    seller_id: "",
    title: "",
    description: "",
    price: 0,
    mainCategory: "",
    subCategory1: "",
    subCategory2: "",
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
            return { ...state, mainCategory: action.payload };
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

    const navigate = useNavigate();

    const { data } = useAuthContext();

    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const [selectedSubCategory, setSelectedSubCategory] = useState<string>('');
    const [selectedSubCategory2, setSelectedSubCategory2] = useState<string>('');

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [state, dispatch] = useReducer(reducer, initialState);


    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch("/api/categories");
                console.log("Response", response);

                if (response.ok) {
                    const data= await response.json();
                    const sanitizedData = data.map((category: any) => ({
                        name: category.name,
                        subcategories: category.subcategories,
                    }));
                    setCategories(sanitizedData as Category[]);
                } else {
                    console.error("Error fetching categories", response);
                }
                
                } catch (error) {
                console.error('Error fetching categories', error);
                }
           };
    
        fetchCategories();
    }, []);

    const addListing = async (listing: Listing) => {
        try {
            const res = await fetch('/api/listings', {
                method: "POST",
                body: JSON.stringify(listing),
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: 'Bearer ' + localStorage.getItem('token')
                },
            });

            if (!res.ok) {
                throw new Error('Failed to create listing');
                return;
            }
            const data = await res.json();
            console.log('Listing created', data);
        } catch (error) {
            console.error('Error creating listing', error);
        }
    }
    

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!state.title ||  !state.price || selectedCategory || !state.condition ) {
            alert("Please fill in at least title, price, category and condition"); // Tämä nyt vaan tässä vaiheessa, pitää tehdä joku custom viesti
            return;
        }
    const listing = {
        seller_name: data.user?.username || "",
        seller_id: data.user?._id,
        title: state.title,
        description: state.description,
        price: state.price,
        mainCategory: selectedCategory,
        subCategory1: selectedSubCategory,
        subCategory2: selectedSubCategory2,
        condition: state.condition,
        image: state.image,
        tags: state.tags,
    }

    addListing(listing);
        
    setIsSubmitted(true);// Tätä voi vähän säätää, mutta tässä vaiheessa halutaan vaan varmistaa, että printtaa jotain
    
    setTimeout(() => {
        alert("Listing created!");
        navigate('/');
        }, 2000);
    };

    const handleClose = () => {
        navigate('/');
    };

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedCategory(e.target.value);
    };

    /*
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('route to get categories');
                const data: Category[] = await response.json();
                setCategories(data);
            } catch (error) {
                console.error('Error fetching categories', error);
            }
        };
    
        fetchCategories();
    }, []);




    const handleInputChange = (field: string, value: string) => {
        dispatchEvent({
            type: 'SET_FIELD',
            field,
            payload: value
        });
    };

    */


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
                        <div id="pikku-inputit" className='flex flex-col md:flex-row space-x-4 items-center'>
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
                                        const value =parseFloat(e.target.value) ;
                                        if (!isNaN(value)) {
                                            // const converted = value.replace(',', '.');
                                            dispatch({ type: 'SET_PRICE', payload: value});}
                                            }}
                                />
                            </div>
                        </div>

                            <div className='flex flex-col py-1'>
                                <label  className='text-base md:text-lg py-1' htmlFor="Category">Category</label>
                                <select  className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                required
                                name="category"
                                size={1}
                                value={selectedCategory}
                                onChange={handleCategoryChange}
                                >
                                    <option value="" disabled>Select category</option>
                                    {categories.map((category) => (
                                        <option key={category.name} value={category.name}>
                                            {category.name}
                                        </option>
                                    ))}
                                    
                                </select>
                            </div>

                            <div className='flex flex-col py-1'>
                                <label  className='text-base md:text-lg py-1' htmlFor="subCategory">Subcategory</label>
                                <select  className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                required
                                name="subCategory"
                                size={1}
                                value={selectedSubCategory}
                                onChange={(e) => setSelectedSubCategory(e.target.value)}
                                >
                                    <option value="" disabled>Select a  subcategory</option>
                                    {categories.find(category => category.name === selectedCategory)?.subcategories.map((subCategory) => (
                                        <option key={subCategory.name} value={subCategory.name}>
                                            {subCategory.name}
                                        </option>
                                    ))}
                                    
                                </select>
                            </div>

                            <div className='flex flex-col py-1'>
                                <label  className='text-base md:text-lg py-1' htmlFor="subCategory2">Subcategory 2</label>
                                <select  className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                required
                                name="subCategory2"
                                size={1}
                                value={selectedSubCategory2}
                                onChange={(e) => setSelectedSubCategory2(e.target.value)}
                                >
                                    <option value="" disabled>Select a subcategory</option>
                                    {categories.find(category => category.name === selectedCategory)?.subcategories.find(subCategory => subCategory.name === selectedSubCategory)?.subcategories2.map((subCategory2) => (
                                        <option key={subCategory2.name} value={subCategory2.name}>
                                            {subCategory2.name}
                                        </option>
                                    ))}
                                    
                                </select>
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