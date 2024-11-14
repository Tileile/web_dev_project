import React, { useState, useEffect } from 'react';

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

