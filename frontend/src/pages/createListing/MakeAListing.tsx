import React, { useState, useEffect, useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../../hooks/useAuthContext';
import { Item } from '../../types';
import { useFetchCategories } from '../../hooks/useFetchCategories';
import ImageUploader from '../../components/ImageUploader';
import ListingForm from './CreateListingForm';
import TagSelector from '../../components/TagSelector';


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
    images: { id: string; src: string }[];
    imageFiles?: File[];
    tags: string[];
}

type State = {
    title: string;
    description: string;
    price: number;
    location: string;
    mainCategory: string;
    subCategory1: string;
    subCategory2: string;
    condition: string;
    images: { id: string; src: string }[];
    imageFiles?: File[];
    tags: string[];
    error?: string;
    formValid: boolean;
}



type Action =
    | { type: 'SET_FIELD'; field: string | number; payload: string | number | string[] }
    | { type: 'SET_IMAGE'; payload: { id: string; src: string; file: File} }
    | { type: 'REMOVE_IMAGE'; payload: string }
    | { type: 'ADD_TAG'; payload: string }
    | { type: 'REMOVE_TAG'; payload: string }
    | { type: 'SET_TAGS'; payload: string[] }
    | { type: 'RESET' }
    | { type: 'SET_VALIDATION'; formValid: boolean }
    | { type: 'SET_INITIAL'; payload: State }



    const reducer = (state: State, action: Action): State => {
        switch (action.type) {
            case 'SET_FIELD':
                return { ...state, [action.field]: action.payload };
            case 'SET_IMAGE':
                return { ...state,
                    images: [...state.images, { id: action.payload.id, src: action.payload.src }],
                    imageFiles: [...(state.imageFiles || [] ), action.payload.file],
                    };
            case 'REMOVE_IMAGE':
                return { ...state,
                    images: state.images.filter((img) => img.id !== action.payload),
                    imageFiles: state.imageFiles?.filter(
                    (_, index) => state.images[index]?.id !== action.payload
                    )};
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


const initialState = {
    title: "",
    description: "",
    price: 0,
    location: "",
    mainCategory: "",
    subCategory1: "",
    subCategory2: "",
    condition: "",
    images: [],
    ImageFiles: [],
    tags: [],
    formValid: false,
    error: ""
};

    

export default function MakeAListing() {

    const navigate = useNavigate();

    const [state, dispatch] = useReducer(reducer, initialState);
    const { data } = useAuthContext();
    const { categories, error: categoriesErrro, isLoading } = useFetchCategories();
    const [isSubmitted, setIsSubmitted] = useState(false);
    
    // Allaoleva sitä varten, että submit-nappiin voi tehdä jotain disablea, jos ei ole ok formi
    useEffect(() => {

        const formValid = !!(
            state.title &&
            state.price &&
            state.mainCategory &&
            state.condition &&
            state.description
        );
        if (state.formValid !== formValid) {
            dispatch({ type: 'SET_VALIDATION', formValid });
        }}, [state.title, state.price, state.mainCategory, state.condition, state.formValid]);


    const addListing = async () => {
        const formData = new FormData();

        if (state.images.length > 0 && state.imageFiles) {
            state.imageFiles.forEach((image) => {
                formData.append('images', image as Blob)
            });
        }
        formData.append('metadata', JSON.stringify({
            city: data.user?.city,
            region: data.user?.region,
            mainCategory: state.mainCategory,
            subCategory1: state.subCategory1,
            subCategory2: state.subCategory2,
            title: state.title,
            description: state.description,
            price: state.price,
            condition: state.condition,
            tags: state.tags,
        }));


        try {
            const response = await fetch ('/api/item', {
                method: 'POST',
                headers: { Authorization: 'Bearer ' + localStorage.getItem('token')},
                body: formData,
            });

            if (response.ok) {
                const result = await response.json();
                console.log('Listing created', result);
            } else {
                state.error = 'Failed to create listing, backend error';
                console.error("Failed to create listing", response.statusText);
            }
            } catch (error) {
                console.error('Error creating listing', error);
            }
        }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!state.title ||  !state.price || !state.mainCategory || !state.condition || !state.images) {
            alert("Please fill in at least title, price, category and condition and upload an image"); // Tämä nyt vaan tässä vaiheessa, pitää tehdä joku custom viesti
            return;
        }
        await addListing();
    
        
        setIsSubmitted(true);// Tätä voi vähän säätää, mutta tässä vaiheessa halutaan vaan varmistaa, että printtaa jotain
        
        if (state.error !== 'Failed to create listing, backend error') {
            setTimeout(() => {
                alert("Listing created!");
                navigate('/');
                }, 2000);
        } else {
            setTimeout(() => {
                alert("Failed to create listing");
                navigate('/');
            }, 2000)
            
        }
    }

    const handleClose = () => {
        navigate('/');
    };

   
   const handleInputChange = (field: string, value: string) => {
    if (field === "mainCategory") {
        dispatch({ type: 'SET_FIELD', field: 'subCategory1', payload: '' });
        dispatch({ type: 'SET_FIELD', field: 'subCategory2', payload: '' });
    }
    if (field === "subCategory1") {
        dispatch({ type: 'SET_FIELD', field: 'subCategory2', payload: '' });
    }
    dispatch({ type: 'SET_FIELD', field, payload: value });
   }

   const handleTagSelection = (tag: string) => {
    const updatedTags = state.tags.includes(tag)
        ? state.tags.filter((t) => t !== tag)
        : [...state.tags, tag];
    dispatch({ type: 'SET_TAGS', payload: updatedTags });
    }

   const handleImageAdd = (src: string, file: File) => {
    const id = crypto.randomUUID();
    dispatch({ type: 'SET_IMAGE', payload: { id, src, file } });
  }

  const handleImageRemove = (id: string) => {
    dispatch({ type: 'REMOVE_IMAGE', payload: id });
  }

  const inputFields = [
    { name: "title", type: "text" , label: "Title" },
    { name: "price", type: "number", label: "Price" },
    { name: "condition", type: "text", label: "Condition" },
    { name: "mainCategory", type: "select", label: "Category" },
    { name: "subCategory1", type: "select", label: "Subcategory" },
    { name: "subCategory2", type: "select", label: "Subcategory 2" },
    ];
    

    return (
        <div className='h-full items-center justify-center flex flex-col bg-hint-of-green dark:bg-light-green'>
            <h1 className='text-3xl font-bold underline border-black my-4'>Create a Listing</h1>
            <div className='w-3/4 flex flex-col md:flex-row justify-center items-center'>

            <ImageUploader images={state.images} handleImageAdd={handleImageAdd} onImageRemove={handleImageRemove} />
            <ListingForm 
                fields={inputFields}
                state={state}
                categories={categories}
                handleInputChange={handleInputChange}
                submitForm={handleSubmit}
                >
                    <div className='w-full'>
                        <TagSelector
                            selectedTags={state.tags}
                            onTagToggle={handleTagSelection}
                        />
                    </div>
            </ListingForm>

            </div>
        </div>
    )

    /*
    return (
        <div className='flex flex-col justify-center bg-light-green items-center md:my-[150px] py-9 w-full h-full'>
                
            <div className='flex flex-col relative bg-accent-bg shadow-2xl border border-4 border-dark-green p-4 md:p-8 w-full md:w-1/2 max-w-[90%] space-around justify-center items-center'>

            <h2 className='font-bold text-2xl '>
                {isSubmitted ? "Listing created!" : "Create a listing"}
            </h2> 
            
                <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-1 font-bold w-full space-around">
                    <div  className='flex flex-wrap gap-4 flex-col md:flex-row space-between justify-center items-center'>

                        <div id="imageContainer" className='md:mx-10 p-4 md:p-10 border border-2 border-black rounded-lg w-64 aspect-square overflow-hidden flex items-center justify-center'>
                            {state.image ? (
                                <img
                                    src={state.image}
                                    alt="Uploaded preview"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <label
                                    htmlFor="imageUpload"
                                    className="cursor-pointer border border-2 border-slate-500 bg-slate-300 hover:bg-slate-400 rounded-lg p-2 shadow-md text-center"
                                >
                                    Upload Image
                                    <input
                                        id="imageUpload"
                                        type="file"
                                        accept="image/jpeg, image/png, image/jpg"
                                        className="hidden"
                                        onChange={(e) => {
                                            if (e.target.files && e.target.files[0]) {
                                                const file = e.target.files[0];
                                                const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
                                                
                                                if (!allowedTypes.includes(file.type)) {
                                                    alert("Only JPG, JPEG, and PNG files are allowed.");
                                                    return;
                                                }

                                                const reader = new FileReader();
                                                reader.onload = (event) => {
                                                    if (event.target?.result) {
                                                        dispatchEvent({ type: "SET_IMAGE", 
                                                            payload: { image: event.target.result as string, file} });
                                                    }
                                                };
                                                reader.readAsDataURL(file);
                                            }
                                        }}
                                    />
                                </label>
                            )}
                        </div>

                        <div id="input-fieldit" className='flex flex-col gap-4 w-full md:w-1/2'>
                        <div id="pikku-inputit" className='flex flex-col md:flex-row space-x-4 items-center'>
                            <div className='flex flex-col'>
                                <label htmlFor="Title"  className='text-base md:text-lg py-1'>Title</label>
                                <input className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                type="text"
                                placeholder='Add title'
                                value={state.title}
                                onChange={(e) => handleInputChange('title', e.target.value)}
                                />
                            </div>

                            <div className='flex flex-col py-1'>
                                <label htmlFor="Price"  className='text-base md:text-lg py-1'>Price</label>
                                <input className='text-base md:text-lg p-1 border border-dark-green rounded w-full' type="number"
                                    placeholder='0,00'
                                    value={state.price}
                                    onChange={(e) => handleInputChange('price', e.target.value)}
                                />
                            </div>
                        </div>

                            <div className='flex flex-col py-1'>
                                <label  className='text-base md:text-lg py-1' htmlFor="Category">Category</label>
                                <select  className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                required
                                name="category"
                                size={1}
                                value={state.mainCategory}
                                onChange={(e) => handleCategoryChange('mainCategory', e.target.value)}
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
                                name="subCategory"
                                size={1}
                                value={state.subCategory1}
                                onChange={(e) => handleCategoryChange('subCategory1', e.target.value)}
                                >
                                    <option value="" disabled>Select a  subcategory</option>
                                    {categories.find(category => category.name === state.mainCategory)?.subcategories.map((subCategory) => (
                                        <option key={subCategory.name} value={subCategory.name}>
                                            {subCategory.name}
                                        </option>
                                    ))}
                                    
                                </select>
                            </div>

                            <div className='flex flex-col py-1'>
                                <label  className='text-base md:text-lg py-1' htmlFor="subCategory2">Subcategory 2</label>
                                <select  className='text-base md:text-lg p-1 border border-dark-green rounded w-full'
                                name="subCategory2"
                                size={1}
                                value={state.subCategory2}
                                onChange={(e) => handleCategoryChange('subCategory2', e.target.value)}
                                >
                                    <option value="" disabled>Select a subcategory</option>
                                    {categories.find(category => category.name === state.mainCategory)?.subcategories.find(subCategory => subCategory.name === state.subCategory1)?.subcategories.map((subCategory) => (
                                        <option key={subCategory.name} value={subCategory.name}>
                                            {subCategory.name}
                                        </option>
                                    ))}
                                    
                                </select>
                            </div>

                            <div className='flex flex-col py-1'>
                                <label className='text-base md:text-lg py-1' htmlFor="Condition">Condition</label>
                                <input className='text-base md:text-lg p-1 border border-dark-green rounded w-full' type="text"
                                placeholder='Perfect, Good, Fair, Poor'
                                value={state.condition}
                                onChange={(e) => handleInputChange('condition', e.target.value)}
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
                                        dispatchEvent({ type: 'ADD_TAG', payload: e.currentTarget.value.trim() });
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
                                        onClick={() => dispatchEvent({ type: 'REMOVE_TAG', payload: tag })}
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
                            onChange={(e) => handleInputChange('description', e.target.value)} 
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
    */
}