import React from 'react';

const FilterBar = ({ tags = [], selectedTags = [], onTagChange }) => {
    return (
        <div className="flex flex-wrap gap-2 p-4 bg-gray-100 rounded-lg">
            <h2 className="text-lg font-semibold">Filter by Tags:</h2>
            {tags.map((tag) => (
                <label key={tag} className="flex items-center">
                    <input
                        type="checkbox"
                        value={tag}
                        checked={selectedTags.includes(tag)}
                        onChange={() => onTagChange(tag)}
                        className="mr-2"
                    />
                    <span className="text-gray-700">{tag}</span>
                </label>
            ))}
        </div>
    );
};

export default FilterBar;