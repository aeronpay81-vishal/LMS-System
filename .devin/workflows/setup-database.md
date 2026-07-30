---
description: How to set up the database
---

This workflow explains how to set up and configure the MySQL database for the Library Management System.

## Prerequisites

- MySQL server installed and running
- MySQL root access or user with database creation privileges
- Basic knowledge of MySQL commands

## Database Setup

1. **Start MySQL server**
   - On Windows: Start MySQL service from Services or use command line
   - On Linux/Mac: `sudo service mysql start` or `sudo systemctl start mysql`

2. **Create the database**
   ```bash
   mysql -u root -p
   ```
   Then run:
   ```sql
   CREATE DATABASE lms;
   USE lms;
   ```

3. **Import the database schema**
   - The main schema file is located at `db/lms.sql`
   - Import it using:
   ```bash
   mysql -u root -p lms < db/lms.sql
   ```
   Or from MySQL command line:
   ```sql
   SOURCE db/lms.sql;
   ```

4. **Run additional migrations**
   - If you need to add the image column to books table:
   ```bash
   mysql -u root -p lms < add_image_column.sql
   ```

## Database Structure

The database consists of 4 main tables:

- **admin**: Stores administrator credentials
  - id, email, password

- **users**: Stores user information
  - id, name, email, password, bio, mob, lock, created_at

- **books**: Stores book information
  - id, name, desc, author, availability, edition, count, image

- **reserve**: Stores book reservations
  - id, user_id, book_id

## Default Credentials

The database comes with default test data:

- **Admin**: hamza@gmail.com (password hash provided)
- **Users**: hamza@gmail.com, naveed@gmail.com (both with same password hash)

**Note**: These are test credentials. Change them for production use.

## Database Configuration

The application connects to MySQL using Flask-MySQL. Ensure your MySQL credentials are configured in the application:

- Update database connection settings in `Models/DB.py` if needed
- The default configuration typically uses localhost with root user

## Backup and Restore

**Backup the database:**
```bash
mysqldump -u root -p lms > backup_lms.sql
```

**Restore from backup:**
```bash
mysql -u root -p lms < backup_lms.sql
```

## Troubleshooting

- If connection fails, verify MySQL is running and credentials are correct
- Check that the database name matches what's configured in the application
- Ensure the user has proper privileges on the database
- If you encounter charset issues, the schema uses latin1 and utf8mb4 collations
