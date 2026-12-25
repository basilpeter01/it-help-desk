const fs = require('fs').promises;
const path = require('path');

const filepath = path.join(__dirname, '../data/employees.json');

let employees = [];
let nextId = 1;

async function saveEmployees() {
  await fs.writeFile(filepath, JSON.stringify(employees, null, 2));
}

async function loadEmployees() {
  try {
    const data = await fs.readFile(filepath, 'utf8');
    employees = data.trim() ? JSON.parse(data) : [];
  } catch (error) {
    if (error.code === 'ENOENT') {
      employees = [];
      await saveEmployees();
    } else {
      throw error;
    }
  }

  employees.forEach((e) => {
    const num = Number(String(e.employeeId || '').slice(3));
    if (!Number.isNaN(num) && num >= nextId) {
      nextId = num + 1;
    }
  });
}

const createEmployee = async (req, res) => {
  try {
    const { name, email, department, status = 'Active' } = req.body;
    const duplicate = employees.find((e) => e.email.toLowerCase() === email.toLowerCase());
    if (duplicate) {
      return res.status(409).json({ message: 'employee with this email already exists' });
    }

    const employee = {
      employeeId: 'EMP' + String(nextId++).padStart(3, '0'),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      department: department.trim(),
      status
    };

    employees.push(employee);
    await saveEmployees();

    return res.status(201).json({
      message: 'employee registered successfully',
      data: employee
    });
  } catch (error) {
    return res.status(500).json({ message: 'error registering employee', error: error.message });
  }
};

const getEmployeeById = (req, res) => {
  const employee = employees.find((e) => e.employeeId === req.params.id);
  if (!employee) {
    return res.status(404).json({ message: 'employee not found' });
  }
  return res.json(employee);
};

module.exports = {
  loadEmployees,
  createEmployee,
  getEmployeeById
};

