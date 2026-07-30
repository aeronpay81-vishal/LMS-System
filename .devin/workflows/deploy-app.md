---
description: How to deploy the application
---

This workflow explains how to deploy the Library Management System to production.

## Prerequisites

- Production server with SSH access
- Domain name configured
- SSL certificate (recommended)
- MySQL database server in production
- Python 3.8+ and Node.js 18+ on server

## Backend Deployment

1. **Prepare production environment variables**
   - Create a `.env` file in the project root
   - Set the following variables:
   ```
   FLASK_APP=app.py
   FLASK_ENV=production
   SECRET_KEY=your-production-secret-key
   DATABASE_URL=mysql://user:password@localhost/library_db
   ```

2. **Install production dependencies**
   ```bash
   pip install -r requirements.txt
   pip install gunicorn
   ```

3. **Configure production database**
   - Set up MySQL database in production
   - Run migration scripts if needed
   - Update database credentials in environment variables

4. **Update CORS configuration**
   - In `app.py`, update the CORS origins to include your production domain:
   ```python
   CORS(app, supports_credentials=True, origins=['https://yourdomain.com'])
   ```

5. **Start production server with Gunicorn**
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

## Frontend Deployment

1. **Build the frontend for production**
   ```bash
   cd frontend
   npm run build
   ```

2. **Serve the built files**
   - The built files will be in the `dist/` directory
   - Configure your web server (Nginx/Apache) to serve these files
   - Or use a service like Vercel, Netlify, or GitHub Pages

3. **Update API endpoints in production**
   - Ensure the frontend makes requests to your production backend URL
   - Update any hardcoded localhost references

## Nginx Configuration Example

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    # Frontend static files
    location / {
        root /path/to/frontend/dist;
        try_files $uri $uri/ /index.html;
    }

    # Backend API proxy
    location /api/ {
        proxy_pass http://localhost:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## SSL Configuration

- Use Let's Encrypt for free SSL certificates
- Configure Nginx to handle HTTPS
- Update CORS to allow HTTPS origins

## Monitoring and Maintenance

- Set up logging for both backend and frontend
- Configure error tracking (Sentry, etc.)
- Set up database backups
- Monitor server resources

## Troubleshooting

- Check Gunicorn logs for backend errors
- Verify database connectivity in production
- Ensure CORS allows your production domain
- Check that static files are being served correctly
