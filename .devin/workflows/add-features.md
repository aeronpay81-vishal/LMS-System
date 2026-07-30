---
description: How to add new features
---

This workflow explains how to add new features to the Library Management System.

## Project Structure Overview

```
library-management-system/
├── app.py                 # Main Flask application
├── routes/                # Route handlers (blueprints)
│   ├── user.py           # User-related routes
│   ├── book.py           # Book-related routes
│   ├── admin.py          # Admin-related routes
│   └── api.py            # API endpoints
├── Models/               # Database access objects
│   ├── UserDAO.py        # User data operations
│   ├── BookDAO.py        # Book data operations
│   ├── AdminDAO.py       # Admin data operations
│   └── DB.py             # Database connection
├── templates/            # HTML templates
│   ├── shared/          # Shared layouts
│   └── admin/            # Admin templates
└── frontend/             # React/Vite frontend
    └── src/              # React components
```

## Adding Backend Features

### 1. Create a New Route

**For user features:** Add to `routes/user.py`
```python
from flask import Blueprint, request, render_template

user_view = Blueprint('user_view', __name__)

@user_view.route('/new-feature', methods=['GET', 'POST'])
def new_feature():
    if request.method == 'POST':
        # Handle POST request
        data = request.form
        # Process data
        return redirect('/success')
    return render_template('new_feature.html')
```

**For admin features:** Add to `routes/admin.py`
**For book features:** Add to `routes/book.py`
**For API endpoints:** Add to `routes/api.py`

### 2. Register the Route

In `app.py`, the blueprint is already registered:
```python
from routes.user import user_view
app.register_blueprint(user_view)
```

### 3. Create Database Operations

**Create a new DAO file** in `Models/` or add to existing ones:

```python
from flask import g

class NewFeatureDAO:
    def __init__(self, db):
        self.db = db
    
    def create_item(self, data):
        cursor = self.db.connection.cursor()
        cursor.execute("INSERT INTO table_name (col1, col2) VALUES (%s, %s)", 
                      (data['col1'], data['col2']))
        self.db.connection.commit()
        return cursor.lastrowid
    
    def get_item(self, item_id):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * FROM table_name WHERE id = %s", (item_id,))
        return cursor.fetchone()
```

### 4. Add Database Tables

Create SQL migration files in the project root:
```sql
-- new_feature_migration.sql
CREATE TABLE new_table (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

Apply the migration:
```bash
mysql -u root -p lms < new_feature_migration.sql
```

## Adding Frontend Features

### 1. Create React Components

Navigate to `frontend/src/` and create new components:

```jsx
// frontend/src/components/NewFeature.jsx
import React, { useState } from 'react';

function NewFeature() {
  const [data, setData] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    // API call to backend
    const response = await fetch('http://localhost:5000/api/new-feature', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data })
    });
  };
  
  return (
    <div className="p-4">
      <h1>New Feature</h1>
      <form onSubmit={handleSubmit}>
        {/* Form fields */}
      </form>
    </div>
  );
}

export default NewFeature;
```

### 2. Add Routes

Update `frontend/src/App.jsx` or your routing configuration:

```jsx
import NewFeature from './components/NewFeature';

// Add to your routes
<Route path="/new-feature" element={<NewFeature />} />
```

### 3. Add API Calls

Use the existing API pattern in `frontend/src/`:

```javascript
// API service functions
export const newFeatureAPI = {
  create: async (data) => {
    const response = await fetch('http://localhost:5000/api/new-feature', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
};
```

## Adding Templates

Create HTML templates in `templates/`:

```html
<!-- templates/new_feature.html -->
{% extends "shared/layout.html" %}

{% block content %}
<div class="new-feature">
    <h1>New Feature</h1>
    <!-- Feature content -->
</div>
{% endblock %}
```

## Testing Your Changes

1. **Backend testing:**
   - Restart Flask server after changes
   - Test routes using curl or Postman
   - Check database operations

2. **Frontend testing:**
   - Restart Vite dev server after changes
   - Test in browser at `http://localhost:5174`
   - Check console for errors

## Best Practices

- Follow existing code patterns and naming conventions
- Use DAO pattern for database operations
- Implement proper error handling
- Add input validation (see validation workflow)
- Update CORS configuration if adding new API endpoints
- Test both frontend and backend integration
- Document your changes in the code comments

## Common Patterns

- **Authentication:** Check `session.get('user_id')` for logged-in users
- **Database access:** Use `g.db` for database connection
- **Form handling:** Use `request.form` for POST data
- **JSON responses:** Use `jsonify()` for API responses
- **Template rendering:** Use `render_template()` for HTML responses
