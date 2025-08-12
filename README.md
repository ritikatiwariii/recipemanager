# Mini Recipe Manager

## Overview
Mini Recipe Manager is a web application that allows users to manage recipes efficiently. Users can search for recipes, filter them by ingredients, and view detailed steps for each recipe. The application supports user authentication, enabling users to sign up and log in to manage their recipes.

## Features
- Search recipes by name or ingredients.
- Filter recipes based on tags such as "vegan" or "quick."
- View detailed steps and ingredients for each recipe.
- User authentication with signup and login functionality.
- Image upload for each recipe, integrated with Cloudinary for storage.

## Tech Stack
- **Frontend**: React, Tailwind CSS
- **Backend**: FastAPI
- **Database**: SQL (using SQLAlchemy)
- **Image Storage**: Cloudinary

## Project Structure
```
mini-recipe-manager
├── backend
│   ├── app
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── crud.py
│   │   ├── database.py
│   │   ├── auth.py
│   │   └── cloudinary_utils.py
│   ├── requirements.txt
│   └── README.md
├── frontend
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── components
│   │   │   ├── RecipeList.jsx
│   │   │   ├── RecipeDetail.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── FilterBar.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Login.jsx
│   │   │   └── ImageUpload.jsx
│   │   ├── pages
│   │   │   ├── Home.jsx
│   │   │   ├── SignupPage.jsx
│   │   │   └── LoginPage.jsx
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── tailwind.css
│   ├── tailwind.config.js
│   ├── package.json
│   └── README.md
├── README.md
```

## Setup Instructions

### Backend
1. Navigate to the `backend` directory.
2. Install the required dependencies:
   ```
   pip install -r requirements.txt
   ```
3. Run the FastAPI application:
   ```
   uvicorn app.main:app --reload
   ```

### Frontend
1. Navigate to the `frontend` directory.
2. Install the required dependencies:
   ```
   npm install
   ```
3. Start the React application:
   ```
   npm start
   ```

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.