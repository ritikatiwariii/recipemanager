import React, { useEffect, useState } from 'react';
import axios from 'axios';

const RecipeList = () => {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                const response = await axios.get('http://localhost:8000/recipes');
                setRecipes(response.data);
            } catch (err) {
                setError('Failed to fetch recipes');
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="recipe-list">
            <h2 className="text-2xl font-bold mb-4">Recipe List</h2>
            <ul>
                {recipes.map(recipe => (
                    <li key={recipe.id} className="border p-4 mb-2 rounded">
                        <h3 className="text-xl font-semibold">{recipe.title}</h3>
                        <p>{recipe.description}</p>
                        <a href={`/recipes/${recipe.id}`} className="text-blue-500">View Details</a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RecipeList;