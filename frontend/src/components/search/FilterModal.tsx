import React, { useEffect, useRef, useState } from "react";
import { Category } from "../../types";
import { useSearchParams } from "react-router-dom";

interface ModalProps {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const FilterModal = ({ isOpen, setIsOpen }: ModalProps) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const modalRef = useRef<HTMLDialogElement>(null);
    const [categories, setCategories] = useState<Category[]>([]);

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

    const handleSubcategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        if (value) {
            searchParams.set("subCategory1", value);
        } else {
            searchParams.delete("subCategory1");
        }

        setSearchParams(searchParams);
    }

    return (
        <dialog ref={modalRef} className="container max-w-screen-md rounded-xl p-5 backdrop:bg-black/50">
            <h1 className="inline-block text-2xl">Search filters</h1>
            <button onClick={() => setIsOpen(false)} className="float-right bg-gray-300 rounded-full aspect-square w-8 hover:bg-gray-200">X</button>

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
        </dialog>
    )
}

export default FilterModal;
