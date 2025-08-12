# Mini Recipe Manager - Frontend

## Overview
The Mini Recipe Manager is a web application that allows users to search for recipes, filter them by ingredients, and view detailed steps. Users can also sign up and log in to manage their recipes, including uploading images.

## Technologies Used
- React (with JSX)
- Tailwind CSS for styling
- FastAPI for the backend
- SQLAlchemy for database management
- Cloudinary for image uploads

## Features
- **Search Recipes**: Users can search for recipes by name or ingredients.
- **Filter by Ingredients**: Users can filter recipes based on available ingredients.
- **View Recipe Details**: Detailed steps and ingredients for each recipe are displayed.
- **User Authentication**: Users can sign up and log in to manage their recipes.
- **Image Upload**: Users can upload images for each recipe, stored in Cloudinary.

## Getting Started

### Prerequisites
- Node.js and npm installed on your machine.
- Access to a FastAPI backend.

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/mini-recipe-manager.git
   cd mini-recipe-manager/frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

### Running the Application
To start the development server, run:
```
npm start
```
This will open the application in your default web browser.

### Folder Structure
- **public/**: Contains the main HTML file.
- **src/**: Contains all React components and pages.
- **components/**: Reusable components like RecipeList, RecipeDetail, SearchBar, FilterBar, Signup, Login, and ImageUpload.
- **pages/**: Contains the main pages of the application.
- **tailwind.css**: Tailwind CSS styles for the application.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.