import React from 'react';
import RecipeList from '../components/RecipeList';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';

const Home = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold mb-4">What to Eat?</h1>
            <SearchBar />
            <FilterBar />
            <RecipeList />
        </div>
    );
};

export default Home;