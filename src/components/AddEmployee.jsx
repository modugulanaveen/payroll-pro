import React, { useState, useCallback, useMemo } from "react";
import { Save, UserPlus, Banknote, Calculator, Shield } from "lucide-react";
import { computeSalary } from "../utils/salary";

const DEPARTMENTS = [
  "Engineering", "Sales", "Marketing", "HR", 
  "Finance", "Operations", "Support", "Management", "General"
];

const BANK_NAMES = [
  "State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank",
  "Kotak Mahindra Bank", "Punjab National Bank", "Bank of Baroda", "Other"
];

const INITIAL_FORM_DATA = {
  // Personal Details
  name: "",
  employeeId: "",
  department: "",
  designation: "",
  email: "",
  phone: "",
  // Salary Details
  basic: "",
  hra: "",
  conveyance: "",
  other: "",
  pf: "",
  tax: "",
  professionalTax: "200",
  paidDays: "26",
  lopDays: "0",
  // Bank Details
  bankName: "",
  bankAccount: "",
  bankIfsc: "",
  // Statutory Details
  panNumber: "",
  uanNumber: "",
  pfNumber: "",
  pfAccount: "",
  joinDate: ""
};

export default function AddEmployee({ employees = [], setEmployees }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === 'panNumber' || name === 'bankIfsc' ? value.toUpperCase() : value 
    }));
  }, []);

  const generateEmployeeId = useCallback(() => 
    `EMP${String(employees.length + 1).padStart(4, '0')}`, 
    [employees.length]
  );

  const handleSubmit = useCallback((e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      alert("Please enter employee name");
      return;
    }
    
    if (!formData.basic || parseFloat(formData.basic) <= 0) {
      alert("Please enter basic salary");
      return;
    }

    // Prepare employee data
    const employeePayload = {
      name: formData.name.trim(),
      employeeId: formData.employeeId || generateEmployeeId(),
      department: formData.department || "General",
      designation: formData.designation || "Employee",
      email: formData.email || "",
      phone: formData.phone || "",
      basic: parseFloat(formData.basic) || 0,
      hra: parseFloat(formData.hra) || 0,
      conveyance: parseFloat(formData.conveyance) || 0,
      other: parseFloat(formData.other) || 0,
      pf: parseFloat(formData.pf) || 0,
      tax: parseFloat(formData.tax) || 0,
      professionalTax: parseFloat(formData.professionalTax) || 200,
      paidDays: parseInt(formData.paidDays) || 26,
      lopDays: parseInt(formData.lopDays) || 0,
      otherDeductions: 0,
      bankName: formData.bankName || "",
      bankAccount: formData.bankAccount || "",
      bankIfsc: formData.bankIfsc || "",
      panNumber: formData.panNumber || "",
      uanNumber: formData.uanNumber || "",
      pfNumber: formData.pfNumber || "",
      pfAccount: formData.pfAccount || "",
      joinDate: formData.joinDate || new Date().toISOString().split('T')[0],
      status: "active",
      joinDateISO: formData.joinDate || new Date().toISOString().split('T')[0]
    };

    // Compute salary
    const computedEmployee = computeSalary(employeePayload);
    const newEmployee = {
      ...computedEmployee,
      id: `EMP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };

    // Add to employees list
    setEmployees(prev => [...prev, newEmployee]);
    
    // Reset form
    setFormData(INITIAL_FORM_DATA);
    
    alert("Employee added successfully!");
  }, [formData, employees.length, setEmployees, generateEmployeeId]);

  const formSections = useMemo(() => [
    {
      title: "Personal Details",
      fields: [
        { name: "name", label: "Full Name *", type: "text", placeholder: "John Doe", required: true },
        { name: "employeeId", label: "Employee ID", type: "text", placeholder: "EMP001" },
        { name: "department", label: "Department", type: "select", options: DEPARTMENTS },
        { name: "designation", label: "Designation", type: "text", placeholder: "Software Engineer" },
        { name: "email", label: "Email Address", type: "email", placeholder: "john@company.com" },
        { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 9876543210" }
      ]
    },
    {
      title: "Salary Details",
      icon: Calculator,
      fields: [
        { name: "basic", label: "Basic Salary *", type: "number", required: true, min: 0, step: 100 },
        { name: "hra", label: "HRA", type: "number", min: 0, step: 100 },
        { name: "conveyance", label: "Conveyance", type: "number", min: 0 },
        { name: "other", label: "Other Allowances", type: "number", min: 0 },
        { name: "pf", label: "PF Contribution", type: "number", min: 0 },
        { name: "tax", label: "Income Tax (TDS)", type: "number", min: 0 },
        { name: "professionalTax", label: "Professional Tax", type: "number", min: 0 },
        { name: "paidDays", label: "Paid Days *", type: "number", min: 0, max: 31, required: true },
        { name: "lopDays", label: "LOP Days", type: "number", min: 0, max: 31 }
      ]
    },
    {
      title: "Bank Details",
      icon: Banknote,
      fields: [
        { name: "bankName", label: "Bank Name", type: "select", options: BANK_NAMES },
        { name: "bankAccount", label: "Account No", type: "text" },
        { name: "bankIfsc", label: "IFSC", type: "text", transform: 'uppercase' }
      ]
    },
    {
      title: "Statutory Details",
      icon: Shield,
      fields: [
        { name: "panNumber", label: "PAN Number", type: "text", placeholder: "ABCDE1234F", transform: 'uppercase' },
        { name: "uanNumber", label: "UAN Number", type: "text", placeholder: "111111111111" },
        { name: "pfNumber", label: "PF Number", type: "text", placeholder: "MH/12345/1234567" },
        { name: "pfAccount", label: "PF A/C Number", type: "text", placeholder: "AA/AAA/9999999/99G/9999999" },
        { name: "joinDate", label: "Date of Joining", type: "date" }
      ]
    }
  ], []);

  return (
    <div className="add-employee-page">
      <header className="page-header">
        <div>
          <h1><UserPlus size={24} /> Add New Employee</h1>
          <p>Enter complete employee details including bank & statutory numbers</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="employee-form">
        {formSections.map((section, sectionIndex) => (
          <section key={sectionIndex} className="form-section">
            <h3>
              {section.icon && <section.icon size={16} />}
              {section.title}
            </h3>
            <div className="form-row">
              {section.fields.map((field, fieldIndex) => (
                <div key={fieldIndex} className="form-group">
                  <label>{field.label}</label>
                  {field.type === 'select' ? (
                    <select
                      name={field.name}
                      value={formData[field.name] || ""}
                      onChange={handleChange}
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
                      name={field.name}
                      value={formData[field.name] || ""}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      min={field.min}
                      max={field.max}
                      step={field.step}
                      style={field.transform ? { textTransform: field.transform } : {}}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            <Save size={16} /> Save Employee
          </button>
        </div>
      </form>
    </div>
  );
}