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

// images have id and src for adding and removing images, imageFiles is an array of files that get uploaded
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

    const [state, dispatch] = useReducer(reducer, initialState); // useReducer is used to manage state in a more complex component
    const { data } = useAuthContext(); // custom hook in the src/hooks folder. Fetches user data from the backend
    const { categories, error: categoriesErrro, isLoading } = useFetchCategories(); // custom hook in the src/hooks folder. Fetches categories from the backend
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [ loading, setLoading ] = useState(false); // used to prevent multiple submissions
    
    // Affects form validation, so that at least some fields are filled in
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

    // utilizes formadata to send the listing to the backend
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
                setLoading(false);
            }
            } catch (error) {
                console.error('Error creating listing', error);
            }
        }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // loading is true when the form is being submitted. Prevents multiple submissions
        if (!state.title ||  !state.price || !state.mainCategory || !state.condition || !state.images || loading) {
            alert("Please fill in at least title, price, category and condition and upload an image"); 
            return;
        }
        setLoading(true);
        await addListing();
    
        
        setIsSubmitted(true);
        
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
    
    // Modularization used, so that individual file sizes remain relatively small. ImageUploader and TagSelector are in src/components.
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
}