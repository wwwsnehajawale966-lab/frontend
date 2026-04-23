# Employee Database Setup

## Database Setup Instructions

### Step 1: Install Server Dependencies
```bash
# Install server dependencies
npm install express cors
npm install --save-dev nodemon
```

### Step 2: Start the Database Server
```bash
# Start the backend server
node server.js
```

Or for development with auto-restart:
```bash
npx nodemon server.js
```

### Step 3: Start the Frontend
```bash
# In a new terminal, start the React app
npm run dev
```

### Step 4: Test the Database
1. Open your browser and go to `http://localhost:5173`
2. Click "Add Employee" 
3. Fill out the form and submit
4. The employee data will be saved to `employees.json` file
5. Check the `employees.json` file to see your data

## Database File
- Employee data is stored in `employees.json` in your project folder
- The database server runs on `http://localhost:5000`
- The frontend connects to the database via API calls

## API Endpoints
- `GET /api/employees` - Get all employees
- `POST /api/employees` - Add new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

## Troubleshooting
- Make sure the server is running on port 5000
- Check browser console for any errors
- Verify `employees.json` file is created when you add employees
