import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const RecipeDetail = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                // Use the correct backend route
                const response = await fetch(`http://localhost:8000/recipes/${id}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch recipe');
                }
                const data = await response.json();
                setRecipe(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipe();
    }, [id]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!recipe) return <div>No recipe found.</div>;

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">{recipe.title}</h1>
            {recipe.image_url && (
                <img src={recipe.image_url} alt={recipe.title} className="my-4" />
            )}
            <h2 className="text-xl">Ingredients:</h2>
            <ul className="list-disc pl-5">
                {recipe.ingredients && recipe.ingredients.map((ingredient) => (
                    <li key={ingredient.id}>{ingredient.name}</li>
                ))}
            </ul>
            <h2 className="text-xl mt-4">Steps:</h2>
            <ol className="list-decimal pl-5">
                {(recipe.steps || []).map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ol>
            <div className="mt-4">
                <span className="font-semibold">Tags:</span>
                {recipe.tags && recipe.tags.map((tag) => (
                    <span key={tag.id} className="ml-2 bg-gray-200 rounded-full px-2 py-1 text-sm">
                        {tag.name}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default RecipeDetail;