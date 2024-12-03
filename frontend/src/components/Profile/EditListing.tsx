import { FormEvent, useEffect, useReducer, useState } from "react"
import { useParams } from "react-router-dom"
import TagSelector from "../TagSelector";
import InputField from "./EditListingForm";
import ImageUploader from "../imageUploader";
import { Item } from "../../types";




// {
//   "seller_name": "pekka",
//   "seller_id": "m2fp3m32m",
//   "title": "Brand New Mountain Bike",
//   "description": "A high-quality mountain bike suitable for all terrains. 27.5-inch wheels, front suspension, and a lightweight aluminum frame.",
//   "price": 450.00,
//   "city": "Espoo",
//   "region": "Uusimaa",
//   "condition": "new",
//   "mainCategory":"Sporting Goods",
//   "subCategory1": "Athletics",
//   "subCategory2": "American Football",
//   "images": [
//       "no.img"
//   ],
//   "tags": [
//       "mountain bike",
//       "cycling",
//       "sports"
//   ]
// }

interface Payload {
  title: string;
  listingType: string;
  price: number;
  description: string;
  location: string;
  tags: string[];
  condition: string;
  mainCategory: string;
  subCategory1: string;
  subCategory2: string;
  images: { id: string; src: string }[];
  imageFiles?: File[];
  error?: string;
}

type Category = {
  name: string;
  subcategories: SubCategory[];
}

type SubCategory = {
  name: string;
  subcategories: SubCategory[];
}

type State = Payload;

/*
type State = {
  title: string;
  listingType: string;
  price: number;
  description: string;
  location: string;
  tags: string[];
  condition: string;
  mainCategory: string;
  subCategory1: string;
  subCategory2: string;
  images: { id: string; src: string }[];
  imageFiles?: File[];
  error?: string;

};
*/
type Action =
  | { field: string; type: 'SET_FIELD'; payload: string | number | string[] }
  | { type: 'SET_IMAGE'; payload: { id: string; src: string; file: File} }
  | { type: 'REMOVE_IMAGE'; payload: string }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'RESET_ERROR'; payload: string }
  | { type: 'SET_INITIAL_STATE'; payload: Omit<Payload, 'imageFiles'> & { images?: { id: string; src: string }[] } };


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
    case 'SET_INITIAL_STATE':
      return { ...state, ...action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'RESET_ERROR':
      return { ...state, error: '' };
    default:
      return state;
  }
};
// Allaoleva varmaan turha
const initialState: State = {
  title: '',
  price: 0,
  listingType: '',
  description: '',
  location: '',
  tags: [],
  condition: '',
  mainCategory: '',
  subCategory1: '',
  subCategory2: '',
  images: [],
  imageFiles: [],
  error: undefined,
};


function EditListing() {
  const { id } = useParams()
  const [state, dispatch] = useReducer(reducer, initialState);
  const [categories, setCategories] = useState<Category[]>([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const allOptions = ['Mountain Bike', 'Cycling', 'Sports', 'Fitness', 'Adventure'];

  useEffect(() => {
    const fetchListing = async () => {
      try {
        console.log("Fetching data");
        const res = await fetch(`/api/item/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch job");
        }
        const data = await res.json();
        console.log(data);
        
        
        dispatch({
          type: 'SET_INITIAL_STATE',
          payload: {
            title: data.title,
            price: data.price,
            listingType: data.type,
            description: data.description,
            location: data.region,
            tags: [...data.tags],
            condition: data.condition,
            mainCategory: data.mainCategory,
            subCategory1: data.subCategory1,
            subCategory2: data.subCategory2,
            images: [],
          },
        });
        
      } catch (error) {
        console.log("Error fetching data", error);
      }
      
    };
    fetchListing();
  }, [id]);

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

  const submitForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const listing = {
      title: state.title,
      type: state.listingType,
      description: state.description,
      location: state.location,
      price: Number(state.price),
    };
    const res = await fetch(`profile/items/${id} `, {
      method: "UPDATE",
      body: JSON.stringify(listing),
      headers: {
        "Content-Type": "application/json",
        Authorization: 'Bearer ' + localStorage.getItem('token')
      },
    })
    const json = await res.json();
    if (!res.ok) {
      console.log(`Error: ${res.status}`);
    }
    if (res.ok) {
      console.log(json)
    }
  };

  const handleTagSelection = (tag: string) => {
    const updatedTags = state.tags.includes(tag)
      ? state.tags.filter((t) => t !== tag)  // Remove tag if already selected
      : [...state.tags, tag];  // Add tag if not selected

    dispatch({
      type: 'SET_FIELD',
      field: 'tags',
      payload: updatedTags,
    });
  };

  const handleInputChange = (field: string, value: string) => {
    if (field === 'mainCategory') { // Resettaa subcategoriat, kun ylempää kategoriaa
      dispatch({ type : 'SET_FIELD', field: 'subCategory1', payload: "" });
      dispatch({ type : 'SET_FIELD', field: 'subCategory2', payload: "" });
    }
    if (field === 'subCategory1') {
      dispatch({ type : 'SET_FIELD', field: 'subCategory2', payload: "" });
    }
    dispatch({
      type: 'SET_FIELD',
      field,
      payload: value,
    });
  };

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
    // { name: "listingType", type: "text" },
    // { name: "location", type: "text" },
    { name: "condition", type: "text", label: "Condition" },
    { name: "mainCategory", type: "select", label: "Main Category" },
    { name: "subCategory1", type: "select", label: "Subcategory 1" },
    { name: "subCategory2", type: "select", label: "Subcategory 2" },
  ];

  return (
    <div className="h-full items-center justify-center flex flex-col mb-16 mt-16">
      <div className="w-3/4 flex flex-col md:flex-row justify-center items-center">

        <ImageUploader images={state.images} onImageAdd={handleImageAdd} onImageRemove={handleImageRemove} />
        <InputField
          fields={inputFields}
          state={state}
          categories={categories}
          handleInputChange={handleInputChange}
          submitForm={submitForm}
        >
          <div className="w-full">
            <button
              className="w-full text-left rounded p-0.5 mb-2 bg-white"
              onClick={() => setDropdownOpen((prev) => !prev)}>Select tags</button>
            <TagSelector
              dropdownOpen={dropdownOpen}
              allOptions={allOptions}
              selectedTags={state.tags}
              onTagToggle={handleTagSelection}
            />
            
          </div>
        </InputField>
      </div>
    </div>
  )
}

export default EditListing;
