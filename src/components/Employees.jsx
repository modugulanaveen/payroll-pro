import React, { useState, useMemo, useCallback } from "react";
import { 
  Edit, Trash2, Search, Save, X,
  User, CreditCard, Building, Banknote, Filter, Shield
} from "lucide-react";
import { computeSalary } from "../utils/salary";

const BANK_NAMES = [
  "State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank",
  "Kotak Mahindra Bank", "Punjab National Bank", "Bank of Baroda",
  "Canara Bank", "Union Bank of India", "Indian Bank", "Other"
];

export default function Employees({ employees = [], setEmployees }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [selectedIds, setSelectedIds] = useState([]);

  // Filter employees based on search
  const filteredEmployees = useMemo(() => {
    if (!searchTerm.trim()) return employees;
    
    const term = searchTerm.toLowerCase();
    return employees.filter(emp =>
      emp.name?.toLowerCase().includes(term) ||
      emp.employeeId?.toLowerCase().includes(term) ||
      emp.department?.toLowerCase().includes(term) ||
      emp.bankAccount?.includes(term) ||
      emp.designation?.toLowerCase().includes(term) ||
      emp.uanNumber?.includes(term) ||
      emp.pfNumber?.includes(term)
    );
  }, [employees, searchTerm]);

  // Toggle employee selection
  const toggleEmployeeSelection = useCallback((employeeId) => {
    setSelectedIds(prev => 
      prev.includes(employeeId) 
        ? prev.filter(id => id !== employeeId)
        : [...prev, employeeId]
    );
  }, []);

  const toggleAllEmployees = useCallback(() => {
    setSelectedIds(prev => 
      prev.length === employees.length ? [] : employees.map(emp => emp.id)
    );
  }, [employees]);

  // Delete handlers
  const handleDelete = useCallback((id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(prev => prev.filter(emp => emp.id !== id));
      setSelectedIds(prev => prev.filter(selectedId => selectedId !== id));
    }
  }, [setEmployees]);

  const handleDeleteSelected = useCallback(() => {
    if (selectedIds.length === 0) {
      alert("No employees selected");
      return;
    }
    if (window.confirm(`Delete ${selectedIds.length} selected employee(s)? This cannot be undone.`)) {
      setEmployees(prev => prev.filter(emp => !selectedIds.includes(emp.id)));
      setSelectedIds([]);
    }
  }, [selectedIds, setEmployees]);

  const handleDeleteAll = useCallback(() => {
    if (employees.length === 0) {
      alert("No employees to delete");
      return;
    }
    if (window.confirm(`Delete all ${employees.length} employees? This cannot be undone.`)) {
      setEmployees([]);
      setSelectedIds([]);
    }
  }, [employees, setEmployees]);

  // Edit handlers
  const startEdit = useCallback((employee) => {
    setEditingEmployee(employee.id);
    setEditForm({ ...employee });
  }, []);

  const saveEdit = useCallback(() => {
    const updatedEmployee = computeSalary(editForm);
    setEmployees(prev => 
      prev.map(emp => emp.id === editingEmployee ? updatedEmployee : emp)
    );
    setEditingEmployee(null);
    setEditForm({});
    alert("Employee updated successfully!");
  }, [editForm, editingEmployee, setEmployees]);

  const cancelEdit = useCallback(() => {
    setEditingEmployee(null);
    setEditForm({});
  }, []);

  // Form field handlers
  const handleEditFormChange = useCallback((field, value) => {
    setEditForm(prev => ({ 
      ...prev, 
      [field]: field === 'bankIfsc' || field === 'panNumber' ? value.toUpperCase() : value 
    }));
  }, []);

  const editFormFields = useMemo(() => [
    { 
      section: "Personal Details", 
      fields: [
        { name: "name", label: "Name *", type: "text", required: true },
        { name: "employeeId", label: "Employee ID", type: "text" },
        { name: "department", label: "Department", type: "text" },
        { name: "designation", label: "Designation", type: "text" },
        { name: "email", label: "Email", type: "email" },
        { name: "phone", label: "Phone", type: "tel" }
      ]
    },
    { 
      section: "Salary Details", 
      icon: CreditCard, 
      fields: [
        { name: "basic", label: "Basic Salary *", type: "number", required: true },
        { name: "hra", label: "HRA", type: "number" },
        { name: "conveyance", label: "Conveyance", type: "number" },
        { name: "other", label: "Other Allowances", type: "number" },
        { name: "pf", label: "PF Contribution", type: "number" },
        { name: "tax", label: "Income Tax", type: "number" },
        { name: "professionalTax", label: "Professional Tax", type: "number" },
        { name: "paidDays", label: "Paid Days", type: "number", min: 0, max: 31 },
        { name: "lopDays", label: "LOP Days", type: "number", min: 0, max: 31 }
      ]
    },
    { 
      section: "Bank Details", 
      icon: Banknote, 
      fields: [
        { name: "bankName", label: "Bank Name", type: "select", options: BANK_NAMES },
        { name: "bankAccount", label: "Account Number", type: "text" },
        { name: "bankIfsc", label: "IFSC Code", type: "text", transform: 'uppercase' }
      ]
    },
    { 
      section: "Statutory Details", 
      icon: Shield, 
      fields: [
        { name: "panNumber", label: "PAN Number", type: "text", transform: 'uppercase' },
        { name: "uanNumber", label: "UAN Number", type: "text" },
        { name: "pfNumber", label: "PF Number", type: "text" },
        { name: "pfAccount", label: "PF A/C Number", type: "text" },
        { name: "joinDate", label: "Date of Joining", type: "date" }
      ]
    }
  ], []);

  // Add table columns for new fields
  const tableColumns = useMemo(() => [
    { key: "select", label: "", width: "50px" },
    { key: "employee", label: "Employee Details", width: "auto" },
    { key: "id", label: "ID", width: "100px" },
    { key: "department", label: "Department", width: "120px" },
    { key: "basic", label: "Basic Salary", width: "120px" },
    { key: "net", label: "Net Salary", width: "120px" },
    { key: "paidDays", label: "Paid/LOP Days", width: "120px" },
    { key: "bank", label: "Bank Details", width: "auto" },
    { key: "actions", label: "Actions", width: "100px" }
  ], []);

  return (
    <div className="employees-page">
      <header className="page-header">
        <div>
          <h1>Employee Management</h1>
          <p>Total Employees: {employees.length} | Selected: {selectedIds.length}</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-danger" 
            onClick={handleDeleteSelected}
            disabled={selectedIds.length === 0}
          >
            <Trash2 size={16} />
            Delete Selected ({selectedIds.length})
          </button>
          <button 
            className="btn btn-danger" 
            onClick={handleDeleteAll}
            disabled={employees.length === 0}
          >
            <Trash2 size={16} />
            Delete All
          </button>
          <button 
            className="btn btn-primary" 
            onClick={() => window.location.hash = "#addEmployee"}
          >
            <User size={16} />
            Add New Employee
          </button>
        </div>
      </header>

      <div className="controls-bar">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name, ID, department, bank, UAN, PF..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search employees"
          />
        </div>
        <div className="filter-info">
          Showing {filteredEmployees.length} of {employees.length} employees
        </div>
      </div>

      <div className="table-container">
        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <User size={48} />
            <h3>No Employees Found</h3>
            <p>{searchTerm ? "No employees match your search" : "Add your first employee to get started"}</p>
            <button 
              className="btn btn-primary"
              onClick={() => window.location.hash = "#addEmployee"}
            >
              Add Employee
            </button>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '50px' }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.length === employees.length && employees.length > 0}
                    onChange={toggleAllEmployees}
                    aria-label="Select all employees"
                  />
                </th>
                <th>Employee Details</th>
                <th>ID</th>
                <th>Department</th>
                <th>Basic Salary</th>
                <th>Net Salary</th>
                <th>Paid/LOP Days</th>
                <th>Bank Details</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(employee.id)}
                      onChange={() => toggleEmployeeSelection(employee.id)}
                      aria-label={`Select ${employee.name}`}
                    />
                  </td>
                  <td>
                    <div className="employee-cell">
                      <div className="avatar">
                        {employee.name?.charAt(0)?.toUpperCase() || "E"}
                      </div>
                      <div>
                        <strong>{employee.name || "Unknown"}</strong>
                        <small>{employee.designation || "Employee"}</small>
                        <div className="employee-extra">
                          {employee.uanNumber && (
                            <span className="uan-badge">UAN: {employee.uanNumber}</span>
                          )}
                          {employee.pfNumber && (
                            <span className="pf-badge">PF: {employee.pfNumber}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="id-badge">{employee.employeeId || "N/A"}</div>
                  </td>
                  <td>{employee.department || "General"}</td>
                  <td>₹{(employee.basic || 0).toLocaleString()}</td>
                  <td>
                    <strong className="net-salary">₹{(employee.net || 0).toLocaleString()}</strong>
                  </td>
                  <td>
                    <div className="attendance-cell">
                      <div className="paid-days">
                        <span className="label">Paid:</span>
                        <span className="value">{employee.paidDays || 26}</span>
                      </div>
                      <div className="lop-days">
                        <span className="label">LOP:</span>
                        <span className="value">{employee.lopDays || 0}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="bank-cell">
                      {employee.bankName ? (
                        <>
                          <div className="bank-name">{employee.bankName}</div>
                          <div className="account-number">
                            A/C: ****{employee.bankAccount?.slice(-4) || "XXXX"}
                          </div>
                          <div className="ifsc-code">
                            IFSC: {employee.bankIfsc || "N/A"}
                          </div>
                        </>
                      ) : (
                        <span className="no-bank">Not Provided</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="icon-btn" 
                        onClick={() => startEdit(employee)}
                        title="Edit"
                        aria-label={`Edit ${employee.name}`}
                      >
                        <Edit size={16} />
                      </button>
                      <button 
                        className="icon-btn danger" 
                        onClick={() => handleDelete(employee.id)}
                        title="Delete"
                        aria-label={`Delete ${employee.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Edit Modal */}
      {editingEmployee && (
        <div className="modal-overlay">
          <div className="modal large-modal">
            <div className="modal-header">
              <h3><Edit size={18} /> Edit Employee</h3>
              <button className="close-btn" onClick={cancelEdit} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            
            <div className="modal-body">
              {editFormFields.map((section, sectionIndex) => (
                <div key={sectionIndex} className="form-section">
                  <h4>
                    {section.icon && <section.icon size={16} />}
                    {section.section}
                  </h4>
                  <div className="form-row">
                    {section.fields.map((field, fieldIndex) => (
                      <div key={fieldIndex} className="form-group">
                        <label>{field.label}</label>
                        {field.type === 'select' ? (
                          <select
                            value={editForm[field.name] || ""}
                            onChange={(e) => handleEditFormChange(field.name, e.target.value)}
                            required={field.required}
                          >
                            <option value="">Select {field.label}</option>
                            {field.options.map(option => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            value={editForm[field.name] || ""}
                            onChange={(e) => handleEditFormChange(field.name, e.target.value)}
                            required={field.required}
                            min={field.min}
                            max={field.max}
                            style={field.transform ? { textTransform: field.transform } : {}}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={cancelEdit}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={saveEdit}>
                <Save size={16} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}