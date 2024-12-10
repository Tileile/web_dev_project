import { FormEvent } from "react";
import { useNavigate } from "react-router-dom";


interface Category {
    name: string;
    subcategories: SubCategory[];
}

interface SubCategory {
    name: string;
    subcategories?: SubCategory[];
}



interface State {
    title: string;
    // listingType: string;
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

interface InputFieldProps {
    fields: { name: string; type: string; label?: string }[];
    state: State;
    categories: Category[];
    handleInputChange: (field: string, value: string) => void;
    submitForm: (e: FormEvent<HTMLFormElement>) => void;
    children?: React.ReactNode;
}

const ListingForm: React.FC<InputFieldProps> = ({ fields, state, categories, handleInputChange, submitForm, children }) => {
    const navigate = useNavigate();
    return (
        <>
            <form
                onSubmit={submitForm}
                className="flex flex-col w-full max-w-md p-6 space-y-5 my-2 items-center bg-accent-bg dark:bg-accent-bg rounded"
                aria-label="Create Listing Form"
            >
                {fields.map((field) => (
                    <div key={field.name} className="w-full flex flex-col">
                        
                        {field.label && (
                            <label className="mb-1 text-sm font-medium" htmlFor={field.name}>
                                {field.label}
                            </label>
                        )}
                        
                        {field.type === "select" ? (
                            <select
                                className="p-0.5 rounded w-full"
                                value={state[field.name as keyof State]?.toString() || ""}
                                onChange={(e) => handleInputChange(field.name, e.target.value)}
                                aria-label={field.label || field.name}
                            >
                                <option value="">Select {field.label || field.name}</option>
                                {field.name === "mainCategory" &&
                                    categories.map((category) => (
                                        <option key={category.name} value={category.name}>
                                            {category.name}
                                        </option>
                                    ))
                                }
                                {field.name === "subCategory1" &&
                                    categories
                                        .find((cat) => cat.name === state.mainCategory)
                                        ?.subcategories.map((subCat) => (
                                            <option key={subCat.name} value={subCat.name}>
                                                {subCat.name}
                                            </option>
                                        ))
                                }
                                {field.name === "subCategory2" &&
                                    categories
                                        .find((cat) => cat.name === state.mainCategory)
                                        ?.subcategories.find((subCat) => subCat.name === state.subCategory1)
                                        ?.subcategories?.map((subCat2) => (
                                            <option key={subCat2.name} value={subCat2.name}>
                                                {subCat2.name}
                                            </option>
                                        ))
                                }
                            </select>
                        ) : (
                            <input
                                id={field.name}
                                className="p-0.5 rounded w-full"
                                type={field.type}
                                placeholder={state[field.name as keyof State]?.toString() || ""}
                                value={state[field.name as keyof State]?.toString() || ""}
                                onChange={(e) => handleInputChange(field.name, e.target.value)}
                                aria-label={field.label || field.name}
                            />
                        )}
                    </div>
                ))}
                {children}
                <label htmlFor="Description" className="mb-1 text-lg font-medium">Description</label>
                <textarea
                    className="w-full"
                    placeholder="Description"
                    value={state.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    aria-label="Description"
                />
                <div className="w-1/2 flex items-center justify-between gap-3">
                    <button
                        type="submit"
                        className="w-1/2 rounded bg-light-green hover:bg-dark-green hover:text-white overflow-hidden"
                        aria-label="Submit"
                    >
                        submit
                    </button>
                    <button
                        className="w-1/2 rounded bg-gray-300 hover:bg-gray-500 overflow-hidden"
                        onClick={() => navigate(-1)}
                        type="button"
                        aria-label="Cancel"
                    >
                        cancel
                    </button>
                </div>
            </form>
        </>
    );
};
export default ListingForm;
