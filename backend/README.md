# Mini Recipe Manager Backend

## Overview
The Mini Recipe Manager is a web application that allows users to manage recipes, including searching, filtering by ingredients, and viewing detailed steps. The backend is built using FastAPI and SQLAlchemy, providing a robust API for the frontend to interact with.

## Features
- User authentication (signup and login)
- Recipe management (create, read, update, delete)
- Ingredient and tag management
- Image upload functionality using Cloudinary

## Setup Instructions

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)

### Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/mini-recipe-manager.git
   cd mini-recipe-manager/backend
   ```

2. Install the required packages:
   ```
   pip install -r requirements.txt
   ```

### Configuration
- Set up your database connection in `app/database.py`.
- Configure your Cloudinary credentials in `app/cloudinary_utils.py`.

### Running the Application
To start the FastAPI application, run:
```
uvicorn app.main:app --reload
```
The application will be available at `http://127.0.0.1:8000`.

### API Endpoints
- **POST /signup**: Create a new user account.
- **POST /login**: Authenticate a user and return a token.
- **GET /recipes**: Retrieve a list of recipes.
- **POST /recipes**: Create a new recipe.
- **GET /recipes/{id}**: Retrieve a specific recipe by ID.
- **PUT /recipes/{id}**: Update a recipe by ID.
- **DELETE /recipes/{id}**: Delete a recipe by ID.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.