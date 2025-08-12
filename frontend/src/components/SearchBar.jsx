import React, { useState } from 'react';
import SearchBar from './SearchBar';

const RecipeApp = () => {
    const [recipes, setRecipes] = useState([]);
    const [filteredRecipes, setFilteredRecipes] = useState([]);

    const handleSearch = (query) => {
        const filtered = recipes.filter((recipe) =>
            recipe.title.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredRecipes(filtered);
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Recipe App</h1>
            <SearchBar onSearch={handleSearch} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {filteredRecipes.length > 0 ? (
                    filteredRecipes.map((recipe) => (
                        <div
                            key={recipe.id}
                            className="border border-gray-300 rounded-lg p-4"
                        >
                            <h2 className="text-xl font-semibold mb-2">
                                {recipe.title}
                            </h2>
                            <p className="text-gray-700">{recipe.description}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500">No recipes found.</p>
                )}
            </div>
        </div>
    );
};

export default RecipeApp;