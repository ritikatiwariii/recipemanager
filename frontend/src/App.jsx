import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './pages/Home';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import RecipeList from './components/RecipeList';
import RecipeDetail from './components/RecipeDetail';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';

const App = () => {
  return (
    <Router>
      <div className="container mx-auto p-4">
        <SearchBar />
        <FilterBar />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/signup" component={SignupPage} />
          <Route path="/login" component={LoginPage} />
          <Route path="/recipes" component={RecipeList} />
          <Route path="/recipe/:id" component={RecipeDetail} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;