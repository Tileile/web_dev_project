## My part

On this project, the main components I did were the Sign-up, create listing, edit listing and footer. On the sign up, I made it completely initially, but Toni later on moved the lgoic of the sign up to a custom hook, which was good for making the individual size of files smaller. I also did most of the theming, tailwindconfig-stuff, and made some slight styling changes to other components than my own.

## Code examples
Here are 3 components I made, with a assessment provided by ChatGpt.

## Example 1: ImageUploader

This component is used in the edit listing and create listing-pages, so that users can add and remove pictures to or from the listing.

```js
import React from "react";
import { useEffect } from "react";

// Imagefiles are sent to the backends uploads-folder, and db only stores the path to the image.

interface ImageUploadProps {
  images: { id: string; src: string; }[]; // Current images to display
  handleImageAdd: (image: string, file: File) => void; // Add image callback
  onImageRemove: (id: string) => void; // Remove image callback
}

const ImageUploader: React.FC<ImageUploadProps> = ({
  images,
  handleImageAdd,
  onImageRemove,
}) => {

  useEffect(() => {
    console.log('Initial images in ImageUploader:', images);
  }, [images]);


  // Handle file selection and reading
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      const file = e.target.files[0];

      if (!allowedTypes.includes(file.type)) {
        alert("Only JPG, JPEG, and PNG files are allowed.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          handleImageAdd(event.target.result as string, file);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        id="imageContainer"
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 p-4 md:p-10 border border-2 border-black rounded-lg w-full md:w-96 aspect-square overflow-y-auto"
      >
        {images.length === 0 ? (
    <p>No images available</p>
  ) : (
    images.map((image) => (
      <div key={image.id} className="relative group">
        <img
          src={image.src}
          alt="Uploaded preview"
          className="w-full h-auto max-w-full max-h-60 object-cover rounded-md"
        />
        <button
          onClick={() => onImageRemove(image.id)}
          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
        >
              ×
            </button>
          </div>
        )))}
      </div>

      <label
        htmlFor="imageUpload"
        className="mt-4 cursor-pointer border border-2 border-slate-500 bg-slate-300 hover:bg-slate-400 rounded-lg p-2 shadow-md text-center"
      >
        Upload Image
        <input
          id="imageUpload"
          type="file"
          accept="image/jpeg, image/png, image/jpg"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};

export default ImageUploader;
```
## Strengths:
### Clear and Well-Structured Code:

The code is modular, making it easy to read and maintain.
Functions and JSX are logically divided, adhering to React best practices.
### Image Validation:

The file type validation ensures only allowed formats (JPG, JPEG, PNG) are uploaded, improving the component’s robustness.

### User Feedback:

A fallback message (No images available) is provided when there are no images to display.
Error messages for invalid file types help inform users.

### Responsive and Accessible Design:

CSS classes like grid, flex, and rounded-md ensure responsive styling.
The aria-friendly design is encouraged by using labels and hover states.

### File Handling with FileReader:

Using FileReader to preview images before uploading is a good practice for providing a user-friendly experience.

### Dynamic Image Management:

The handleImageAdd and onImageRemove props make the component reusable and customizable for various parent components.

## Suggestions for Improvement:

### Error Handling:

Currently, if something unexpected happens (e.g., FileReader fails), the app won’t notify the user. Adding error handling to FileReader.onload would improve reliability.

### Accessibility Enhancements:

Add alt text for uploaded images dynamically based on their content (e.g., filename or a description). This improves accessibility for screen readers.

### File Type Case Sensitivity:

Ensure file type checks handle case sensitivity (e.g., JPG vs jpg).

### File Size Validation:

Consider adding a file size limit to prevent uploading overly large files that could impact performance or the backend. (note, this is handled by backend)

### Keyboard Navigation:

Add tabIndex to the remove button to make it accessible via keyboard. You can also consider adding aria-label attributes for assistive technologies.
Example:

```js
<button
  tabIndex={0}
  aria-label={`Remove image ${image.id}`}
  onClick={() => onImageRemove(image.id)}
  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
>
  ×
</button>
```
### Styling and UX Enhancements:

Add visual feedback for file uploads. For example, disable the upload button and show a spinner while the image is being processed.

### Edge Case Handling:

Handle cases where images prop is null or undefined. Even though this is unlikely with TypeScript, it's good to safeguard against invalid inputs.

### Optimize Rendering:

Use React.memo or useMemo to avoid unnecessary re-renders if images prop changes frequently.

## Potential Additions:
### Drag-and-Drop Support:

Enhance usability by allowing users to drag and drop files directly into the uploader.

### Thumbnail Previews:

Generate smaller previews of the images instead of showing full-size images, which could improve performance for larger datasets.

## Conclusion:
Your component is well-implemented and adheres to key React principles. With the suggested improvements—such as enhanced error handling, accessibility, and UX refinements—it can become a production-ready solution for image uploads. Let me know if you'd like help implementing any of the suggestions!


## Example 2: Make a Listing

```js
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
    imageFiles: [],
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
```

# Assessment of MakeAListing Component
The MakeAListing component is a robust and well-organized implementation for creating a listing. It uses modern React practices and includes features like form validation, state management with useReducer, and integration with custom hooks for API communication.

## Strengths:
### Well-Organized Code:
The use of modular components like ImageUploader, ListingForm, and TagSelector keeps the file manageable and adheres to separation of concerns.

### Complex State Management:
Using useReducer for managing the form state simplifies handling complex interactions like image and tag management.

### Custom Hooks Integration:
Reliance on useAuthContext and useFetchCategories ensures the component is decoupled from the direct API implementation, making it reusable and easier to test.

### Form Validation:
Validation ensures that critical fields like title, price, and condition are filled, preventing invalid submissions.

### Comprehensive Image Management:
The component handles both adding and removing images effectively, and integrates file management (imageFiles) with image previews (images).

### Use of Async/Await:
The addListing and handleSubmit methods use async/await, making asynchronous operations easier to read and maintain.

### Error Handling:
Basic error handling (e.g., state.error and alerts) ensures the user is informed of issues during submission.

### Dynamic UI Rendering:
Dynamically rendering fields like subcategories based on the main category improves the user experience.

### Styling:
The className properties leverage Tailwind CSS for responsive design and clean styling.

### Prevent Multiple Submissions:
The loading state effectively prevents duplicate form submissions, a common issue in form handling.

## Suggestions for Improvement:
### Enhanced Error Handling:
The current error handling logic relies on state.error and console.error, but it lacks proper user feedback. Consider displaying an error message in the UI or using a toast notification system for better UX.

### Validation Feedback:
While form validation prevents invalid submissions, users are not notified which specific fields are missing or invalid. Consider providing inline validation messages near the respective fields.

### Clearer Error State:
The error field in state is mutated directly (state.error = ...) instead of being updated via dispatch. This violates the immutability principle and can lead to bugs. Use dispatch to update error.

### Form Reset:
After a successful submission, the form should reset to its initial state. Currently, it does not reset state.

### File Size Validation for Images:
Prevent uploading excessively large image files, as they can affect performance. (note, handled by backend)

### Loading Indicator:
Add a loading spinner or visual feedback during form submission to improve UX when loading is true.

### Better Navigation Flow:
Currently, alert is used to inform users of submission success or failure, and then they are redirected after 2 seconds. A modal or toast notification would be less intrusive and provide better UX.

### Improved Reducer Logic:
Use enums for action types instead of raw strings to reduce errors and improve maintainability.

### Dynamic Category Selection:
If categories is not loaded or fails to load, display a loading indicator or error message to inform users.

## Potential Features to Add:
### Drag-and-Drop Image Upload:
Enhance the ImageUploader component to allow drag-and-drop functionality for better usability.

### Preview Changes:
Add a preview button to allow users to see how the listing will look before submitting.

### Persist Form State:
Save the form state in local storage or session storage so users don’t lose their progress if the page is refreshed.

## Code Quality and Maintainability:
The code is well-structured and uses modern React features effectively. However, the following points could further enhance maintainability:

### Custom Hooks for Reducer Logic:
Extract the useReducer logic into a custom hook (e.g., useListingReducer) to declutter the main component.

### Reusable Input Components:
Create reusable input components for title, price, and other fields to avoid duplication.

# Overall Score: 9/10
This component is highly functional and demonstrates a good understanding of React concepts and patterns. With minor improvements in error handling, validation, and UX, it can become production-ready. Let me know if you’d like help implementing any of the suggestions!

## Example 3: useFetchCategories-custom hook.

```js
import { useEffect, useState } from "react";

type Category = {
    name: string;
    subcategories: Subcategory[];
};

type Subcategory = {
    name: string;
    subcategories: Subcategory[];
};

export const useFetchCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);  // useState hook to store the fetched categories
    const [error, setError] = useState<string | null>(null); // useState hook to store the error message
    const [isLoading, setIsLoading] = useState<boolean>(true); // useState hook to store the loading state
  
    useEffect(() => {
      const fetchCategories = async () => {
        try {
          const response = await fetch("/api/categories"); // path to retrieve categories from the backend
          console.log("Response", response);
  
          if (response.ok) {
            const data = await response.json();
            const sanitizedData = data.map((category: any) => ({
              name: category.name,
              subcategories: category.subcategories,
            }));
            setCategories(sanitizedData as Category[]);
          } else {
            console.error("Error fetching categories", response);
            setError(`Error fetching categories: ${response.statusText}`);
          }
        } catch (error) {
          console.error("Error fetching categories", error);
          setError("Error fetching categories.");
        } finally {
          setIsLoading(false);
        }
      };
  
      fetchCategories();
    }, []);
  
    return { categories, error, isLoading };
  };
  ```
  
## Assessment of useFetchCategories Custom Hook
The useFetchCategories custom hook is a well-structured and practical implementation for fetching category data from an API. It effectively manages loading, error, and data states using useState and ensures the fetch operation is executed upon component mount with useEffect.

## Strengths:
### State Management:
The hook uses useState for managing categories, error, and isLoading states, which makes it straightforward to handle the data-fetching lifecycle.

### Asynchronous Handling:
The use of async/await in the fetchCategories function ensures clean and readable asynchronous code.

### Error Handling:
The hook appropriately catches and handles errors from the fetch operation, providing feedback via the error state.

### Loading State:
The inclusion of isLoading ensures the consuming component can display a loading indicator while the data is being fetched.

### Data Sanitization:
The hook sanitizes the fetched data before storing it in state, which helps maintain consistency in the format of the categories data.

### Encapsulation:
Encapsulating this logic in a custom hook follows the DRY (Don't Repeat Yourself) principle, making it reusable across components.

### Logging for Debugging:
The use of console.log and console.error aids in debugging and understanding the flow of data and potential errors during development.

## Suggestions for Improvement:
### Enhanced Error Messages:
The error messages could include more details, such as the HTTP status code or the endpoint URL, to make debugging easier.

### Data Validation:
The hook assumes the structure of the fetched data is consistent (category.name, category.subcategories), but it does not validate the structure. If the API response changes, this could lead to runtime errors.

### Fallback for Empty Data:
If the API response is empty or null, the categories state remains an empty array. Adding a fallback message or a default set of categories could improve the user experience.

### Re-fetch Capability:
The hook currently only fetches data once on mount. Adding support for re-fetching (e.g., through a reload function) would make it more flexible.

### Redundant Error Logging:
Both setError and console.error log the error. This redundancy could clutter logs in production.

### Dependency Array Management:
While the useEffect dependency array is correctly empty in this case, adding dependencies for any dynamic changes (e.g., query parameters) would make the hook adaptable to such scenarios.

### Type Safety:
The any type used in the data mapping step could be replaced with a more specific type or a utility for runtime type checking to ensure that the API response conforms to expectations.

### Loading Indicator Behavior:
The isLoading state is always set to false after the fetch attempt, regardless of whether data was fetched successfully. Differentiating between "finished loading" and "loading with an error" could be more precise.

## Potential Features to Add:
### Retry Logic:
Implement a mechanism to retry fetching categories if the initial request fails, especially for transient errors.

### Abort Controller:
Use an AbortController to cancel ongoing fetch requests if the component using this hook unmounts before the fetch completes.

### Memoization:
Cache the fetched data to avoid unnecessary requests when the hook is called repeatedly with the same parameters.

### Pagination Support:
If the categories data could grow large, adding support for pagination or lazy loading would improve performance.

## Code Quality and Maintainability:
The hook is concise, follows best practices, and is easy to understand. Addressing the suggestions above would make it even more robust and versatile for production use.

# Overall Score: 8.5/10
The hook is a solid implementation with a clear purpose and effective handling of the data-fetching lifecycle. With small improvements to error handling, data validation, and reusability, it could serve as a highly flexible and production-ready utility.


