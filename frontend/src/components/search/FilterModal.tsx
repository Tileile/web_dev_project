import React, { useEffect, useRef, useState } from "react";
import { Category, Location } from "../../types";
import { useSearchParams } from "react-router-dom";

// Define props interface for the FilterModal component
interface ModalProps {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const FilterModal = ({ isOpen, setIsOpen }: ModalProps) => {
    const [searchParams, setSearchParams] = useSearchParams(); // hook to manage URL search params
    const modalRef = useRef<HTMLDialogElement>(null); // reference to the dialog element
    const [categories, setCategories] = useState<Category[]>([]); // state to store categories
    const [locations, setLocations] = useState<Location[]>([]); // state to store locations

    // Fetch the categories from the API when the component mounts
    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/api/categories");
                const data = await res.json();
                setCategories(data);
            } catch (e) {
                console.error(e);
            }
        })();
    }, []);

    // Fetch the locations from the API when the component mounts
    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("/api/locations");
                const data = await res.json();
                setLocations(data);
            } catch (e) {
                console.error(e);
            }
        })();
    }, []);

    // Show or hide the modal based on the isOpen state
    useEffect(() => {
        const dialog = modalRef.current;

        if (dialog) {
            if (isOpen) {
                dialog.showModal();
            } else {
                dialog.close();
            }
        }
    }, [isOpen]);

    // Handle category change
    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value) {
            searchParams.set("category", value);
            searchParams.delete("subCategory1");
        } else {
            searchParams.delete("category");
            searchParams.delete("subCategory1");
        }

        setSearchParams(searchParams);
    }

    // Handle subcategory change
    const handleSubcategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value) {
            searchParams.set("subCategory1", value);
        } else {
            searchParams.delete("subCategory1");
        }

        setSearchParams(searchParams);
    }

    // Handle region change
    const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value) {
            searchParams.set("region", value);
            searchParams.delete("city");
        } else {
            searchParams.delete("region");
            searchParams.delete("city");
        }

        setSearchParams(searchParams);
    }

    // Handle city change
    const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value) {
            searchParams.set("city", value);
        } else {
            searchParams.delete("city");
        }

        setSearchParams(searchParams);
    }

    // Render the component
    return (
        <dialog ref={modalRef} className="container max-w-screen-md rounded-xl p-5 backdrop:bg-black/50">
            <h1 className="inline-block text-2xl">Search filters</h1>
            <button onClick={() => setIsOpen(false)} className="float-right bg-gray-300 rounded-full aspect-square w-8 hover:bg-gray-200">X</button>

            {/* category filters */}
            <div>
                <h2>Category</h2>
                <select value={searchParams.get("category") || ""} onChange={handleCategoryChange}>
                    <option value="" defaultChecked>All categories</option>
                    {categories.map((category, i) => (
                        <option key={i} value={category.name}>{category.name}</option>
                    ))}
                </select>
                {searchParams.get("category") && <>
                    <h2>Subcategory</h2>
                    <select value={searchParams.get("subCategory1") || ""} onChange={handleSubcategoryChange}>
                        <option value="">All subcategories</option>
                        {categories.find((c) => c.name == searchParams.get("category"))?.subcategories.map((category, i) => (
                            <option key={i} value={category.name}>{category.name}</option>
                        ))}
                    </select>
                </>}
            </div>

            {/* location filters */}
            <div>
                <h2>Region</h2>
                <select value={searchParams.get("region") || ""} onChange={handleRegionChange}>
                    <option value="">All regions</option>
                    {locations.map((location, i) => (
                        <option key={i} value={location.name}>{location.name}</option>
                    ))}
                </select>
                {searchParams.get("region") && <>
                    <h2>City</h2>
                    <select value={searchParams.get("city") || ""} onChange={handleCityChange}>
                        <option value="">All cities</option>
                        {locations.find((c) => c.name == searchParams.get("region"))?.cities.map((location, i) => (
                            <option key={i} value={location}>{location}</option>
                        ))}
                    </select>
                </>}
            </div>
        </dialog>
    )
}

export default FilterModal;
