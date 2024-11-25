interface TagSelectorProps{
    dropdownOpen: boolean,
    allOptions: string[],
    selectedTags: string[],
    onTagToggle: (tag: string) => void,
}

const TagSelector: React.FC<TagSelectorProps> = ({ dropdownOpen, allOptions, selectedTags, onTagToggle}) => {
    return (
        <div>
            {dropdownOpen && (
                <div className="absolute mt-1 w-full border bg-white shadow-md rounded z-10 max-h-40 overflow-y-auto">
                    {allOptions.map((option) => (
                        <label key={option} className="flex items-center px-4 py-2 cursor-pointer hover:bg-gray-100">
                            <input
                                type="checkbox"
                                checked={selectedTags.includes(option)}
                                onChange={() => onTagToggle(option)}
                                className="mr-2"
                            />
                            {option}
                        </label>
                    ))}
                </div>
            )}
            <div className="flex flex-wrap gap-2 mb-2">
                {selectedTags.map((tag: any) => (
                    <span
                        key={tag}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded flex items-center gap-1"
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => onTagToggle(tag)} // Deselect tag
                            className="text-red-500 font-bold"
                        >
                            ×
                        </button>
                    </span>
                ))}
            </div>
        </div>
    );
};

export default TagSelector;
