import { useState } from "react";

interface TagSelectorProps {
    selectedTags: string[];
    onTagToggle: (tag: string) => void;
}

const TagSelector: React.FC<TagSelectorProps> = ({ selectedTags, onTagToggle }) => {
    const [newTag, setNewTag] = useState('');

    const handleSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && newTag.trim()) {
            e.preventDefault();
            if (!selectedTags.includes(newTag.trim())) {
                onTagToggle(newTag.trim());
            }
            setNewTag('');
        }
    };

    return (
        <div className="w-full">
            <div className="relative">
                <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={handleSubmit}
                    placeholder="Type a tag and press Enter"
                    className="w-full p-2 border rounded focus:outline-none focus:border-blue-500"
                    aria-label="Add new tag"
                />
            </div>
            
            <div className="flex flex-wrap gap-2 mt-2">
                {selectedTags.map((tag) => (
                    <span
                        key={tag}
                        className="bg-blue-100 text-blue-800 px-2 py-1 rounded flex items-center gap-1"
                    >
                        {tag}
                        <button
                            type="button"
                            onClick={() => onTagToggle(tag)}
                            className="text-red-500 font-bold"
                            aria-label={`Remove ${tag} tag`}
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