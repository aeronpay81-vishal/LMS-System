---
description: How to run the application
---

This workflow explains how to run the Library Management System application, which consists of a Flask backend and a React/Vite frontend.

## Prerequisites

- Python 3.8 or higher
- Node.js 18 or higher
- MySQL database server
- Git

## Backend Setup

1. **Navigate to the project root directory**
   ```bash
   cd c:\Users\Admin\Desktop\libarary\library-management-system
   ```

2. **Create and activate Python virtual environment**
   ```bash
   python -m venv venv
   venv\Scripts\activate
   ```

3. **Install backend dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up MySQL database**
   - Create a MySQL database named `library_db`
   - Run the SQL migration script if needed:
   ```bash
   mysql -u root -p < add_image_column.sql
   ```

5. **Set environment variables**
   ```bash
   set FLASK_APP=app.py
   set FLASK_ENV=development
   ```

6. **Start the Flask backend server**
   ```bash
   python -m flask run
   ```
   Or use the provided run script:
   ```bash
   python run
   ```
   The backend will run on `http://localhost:5000`

## Frontend Setup

1. **Navigate to the frontend directory**
   ```bash
   cd frontend
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Start the Vite development server**
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5174` (configured in vite.config.js)

## Running the Application

The application requires both backend and frontend to be running simultaneously:

- **Backend**: Flask server on `http://localhost:5000`
- **Frontend**: Vite dev server on `http://localhost:5174`

The frontend is configured to communicate with the backend via CORS, allowing requests to `http://localhost:5000`.

## Troubleshooting

- If you encounter CORS errors, ensure the backend is running and the CORS origins are correctly configured in `app.py`
- If database connection fails, verify MySQL is running and credentials are correct
- If frontend can't reach backend, check that both servers are running on their respective ports
