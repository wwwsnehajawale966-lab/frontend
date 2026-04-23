const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const DB_FILE = path.join(__dirname, 'employees.json');

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database file if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify([]));
}

// Helper functions
const readEmployees = () => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading employees:', error);
    return [];
  }
};

const writeEmployees = (employees) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(employees, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing employees:', error);
    return false;
  }
};

// Routes
app.get('/api/employees', (req, res) => {
  try {
    const employees = readEmployees();
    res.json(employees);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch employees' });
  }
});

app.post('/api/employees', (req, res) => {
  try {
    const employees = readEmployees();
    const newEmployee = {
      id: Date.now().toString(),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    employees.push(newEmployee);
    
    if (writeEmployees(employees)) {
      res.status(201).json(newEmployee);
    } else {
      res.status(500).json({ error: 'Failed to save employee' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to create employee' });
  }
});

app.put('/api/employees/:id', (req, res) => {
  try {
    const employees = readEmployees();
    const index = employees.findIndex(emp => emp.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    
    employees[index] = {
      ...employees[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    if (writeEmployees(employees)) {
      res.json(employees[index]);
    } else {
      res.status(500).json({ error: 'Failed to update employee' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update employee' });
  }
});

app.delete('/api/employees/:id', (req, res) => {
  try {
    const employees = readEmployees();
    const index = employees.findIndex(emp => emp.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    
    employees.splice(index, 1);
    
    if (writeEmployees(employees)) {
      res.json({ message: 'Employee deleted successfully' });
    } else {
      res.status(500).json({ error: 'Failed to delete employee' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete employee' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Database file: ${DB_FILE}`);
});
