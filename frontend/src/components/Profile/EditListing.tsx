import { FormEvent, useEffect, useReducer, useState } from "react"
import { useParams } from "react-router-dom"
import TagSelector from "../TagSelector";
import InputField from "./EditListingForm";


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
  category: string;
  error?: string;
}

type State = {
  title: string;
  listingType: string;
  price: number;
  description: string;
  location: string;
  tags: string[];
  condition: string;
  category: string;
  error?: string;

};

type Action =
  | { field: string; type: 'SET_FIELD'; payload: string | number | string[] }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'RESET_ERROR'; payload: string }
  | { type: 'SET_INITIAL_STATE'; payload: Payload };


const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.payload };
    case 'SET_INITIAL_STATE':
      return { ...state, ...action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'RESET_ERROR':
      return { ...state, error: '' };
  }
}

const initialState: State = {
  title: '',
  price: 0,
  listingType: '',
  description: '',
  location: '',
  tags: [],
  condition: '',
  category: '',
};


function EditListing() {
  const { id } = useParams()
  const [state, dispatch] = useReducer(reducer, initialState);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const allOptions = ['Mountain Bike', 'Cycling', 'Sports', 'Fitness', 'Adventure'];

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await fetch(`/api/items/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!res.ok) {
          throw new Error("Failed to fetch job");
        }
        const data = await res.json();

        dispatch({
          type: 'SET_INITIAL_STATE',
          payload: {
            title: data.title,
            price: data.price,
            listingType: data.type,
            description: data.description,
            location: data.location,
            tags: [...data.tags],
            condition: data.condition,
            category: data.category,
          },
        });
      } catch (error) {
        console.log("Error fetching data", error);
      }
    };
    fetchListing();
  }, [id]);

  const submitForm = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const listing = {
      title: state.title,
      type: state.listingType,
      description: state.description,
      location: state.location,
      price: Number(state.price),
    };
    const res = await fetch(`profile/item/${id} `, {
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
    dispatch({
      type: 'SET_FIELD',
      field,
      payload: value,
    });
  };

  const inputFields = [
    { name: "title", type: "text" },
    { name: "price", type: "number" },
    { name: "listingType", type: "text" },
    { name: "location", type: "text" },
    { name: "condition", type: "text" },
    { name: "category", type: "text" },
  ];

  return (
    <div className="h-full items-center justify-center flex flex-col mb-16 mt-16">
      <div className="w-3/4 flex justify-center">
        <InputField
          fields={inputFields}
          state={state}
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
