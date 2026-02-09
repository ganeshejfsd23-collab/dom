let employees = [];

const form = document.getElementById("employeeForm");
const tableBody = document.getElementById("employeeTableBody");
const totalEmployees = document.getElementById("totalEmployees");
const totalSalary = document.getElementById("totalSalary");
const highestSalary = document.getElementById("highestSalary");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const department = document.getElementById("department").value.trim();
  const salary = parseFloat(document.getElementById("salary").value);

  if (!name || !department || !salary) return;

  const employee = { name, department, salary };
  employees.push(employee);

  updateTable();
  updateDashboard();

  form.reset();
});

function updateTable() {
  tableBody.innerHTML = "";
  employees.forEach((emp, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.department}</td>
      <td>₹${emp.salary}</td>
      <td>
        <button onclick="editEmployee(${index})">Edit</button>
        <button onclick="deleteEmployee(${index})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });
}

function updateDashboard() {
  const totalEmp = employees.length;
  const totalSal = employees.reduce((sum, emp) => sum + emp.salary, 0);
  const highestSal = employees.length ? Math.max(...employees.map(emp => emp.salary)) : 0;

  totalEmployees.textContent = `Total Employees: ${totalEmp}`;
  totalSalary.textContent = `Total Salary: ₹${totalSal}`;
  highestSalary.textContent = `Highest Salary: ₹${highestSal}`;
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  updateTable();
  updateDashboard();
}

function editEmployee(index) {
  const emp = employees[index];
  document.getElementById("name").value = emp.name;
  document.getElementById("department").value = emp.department;
  document.getElementById("salary").value = emp.salary;

  employees.splice(index, 1); // remove old entry, will be re-added on submit
  updateTable();
  updateDashboard();
}