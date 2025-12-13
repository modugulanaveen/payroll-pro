import React, { useState, useCallback, useRef } from "react";
import Papa from "papaparse";
import { computeSalary } from "../utils/salary";
import { Upload, AlertCircle, FileSpreadsheet, Download, CheckCircle } from "lucide-react";

const CSV_HEADERS = [
  'Name', 'EmployeeID', 'Department', 'Designation', 
  'Basic', 'HRA', 'Conveyance', 'Other', 
  'PF', 'Tax', 'ProfessionalTax', 
  'BankName', 'BankAccount', 'IFSC', 
  'Email', 'Phone', 'PAN',
  'PaidDays', 'LOPDays', 'UANNumber', 'PFNumber', 'PFAccount'
];

// Update SAMPLE_DATA:
const SAMPLE_DATA = [
  'John Doe', 'EMP001', 'Engineering', 'Software Engineer', 
  '50000', '20000', '1600', '0', 
  '1800', '5000', '200', 
  'HDFC Bank', '123456789012', 'HDFC0001234', 
  'john@company.com', '+91 9876543210', 'ABCDE1234F',
  '26', '0', '111111111111', 'MH/12345/1234567', 'AA/AAA/9999999/99G/9999999'
];
export default function CSVUpload({ employees = [], setEmployees }) {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [fileName, setFileName] = useState("");
  const [parsing, setParsing] = useState(false);
  const fileInputRef = useRef(null);

  const parseNumber = useCallback((value) => {
    if (!value || value === '') return 0;
    const cleaned = value.toString()
      .replace(/[₹,$,]/g, '')
      .replace(/\s+/g, '')
      .trim();
    const num = parseFloat(cleaned);
    return isNaN(num) ? 0 : num;
  }, []);

  const generateEmployeeId = useCallback((index) => 
    `EMP${String(employees.length + index + 1).padStart(4, '0')}`, 
    [employees.length]
  );

  const processCSVRow = useCallback((row, index) => {
    const cleanedRow = {};
    Object.keys(row).forEach(key => {
      const value = row[key];
      cleanedRow[key.toLowerCase()] = value === null || value === undefined || value === '' 
        ? '' 
        : value.toString().trim();
    });

    const employeeId = cleanedRow.employeeid || 
                      cleanedRow.empid || 
                      cleanedRow.id || 
                      generateEmployeeId(index);

    return {
      id: `EMP-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`,
      employeeId: /[a-zA-Z]/.test(employeeId) ? employeeId : employeeId,
      name: cleanedRow.name || cleanedRow.fullname || `Employee ${index + 1}`,
      department: cleanedRow.department || cleanedRow.dept || "General",
      designation: cleanedRow.designation || cleanedRow.position || "Employee",
      basic: parseNumber(cleanedRow.basic || cleanedRow.basicsalary),
      hra: parseNumber(cleanedRow.hra),
      conveyance: parseNumber(cleanedRow.conveyance || cleanedRow.conveyanceallowance),
      other: parseNumber(cleanedRow.other || cleanedRow.otherallowances),
      pf: parseNumber(cleanedRow.pf || cleanedRow.providentfund),
      tax: parseNumber(cleanedRow.tax || cleanedRow.incometax || cleanedRow.tds),
      professionalTax: parseNumber(cleanedRow.professionaltax || cleanedRow.pt || 200),
      otherDeductions: parseNumber(cleanedRow.otherdeductions),
      bankName: cleanedRow.bankname || cleanedRow.bank || "",
      bankAccount: cleanedRow.bankaccount || cleanedRow.accountno || cleanedRow.accountnumber || "",
      bankIfsc: cleanedRow.ifsc || cleanedRow.ifscode || "",
      email: cleanedRow.email || "",
      phone: cleanedRow.phone || cleanedRow.mobile || cleanedRow.phonenumber || "",
      panNumber: cleanedRow.pan || cleanedRow.pannumber || "",
      status: "active",
      joinDate: new Date().toISOString().split('T')[0],
       paidDays: parseInt(cleanedRow.paiddays || cleanedRow.paid_days || '26') || 26,
  lopDays: parseInt(cleanedRow.lopdays || cleanedRow.lop_days || '0') || 0,
  uanNumber: cleanedRow.uan || cleanedRow.uannumber || "",
  pfNumber: cleanedRow.pfnumber || cleanedRow.pf_no || "",
  pfAccount: cleanedRow.pfaccount || cleanedRow.pf_account || "",
  // ... rest of fields ...
    };
  }, [parseNumber, generateEmployeeId]);

  const handleFileParse = useCallback((results) => {
    if (results.errors.length > 0) {
      setError(`CSV parse errors: ${results.errors.map(e => e.message).join(', ')}`);
      return;
    }

    const parsed = results.data.map((row, index) => 
      computeSalary(processCSVRow(row, index))
    );

    const validEmployees = parsed.filter(emp => emp.name && emp.name !== "Employee");
    
    if (validEmployees.length === 0) {
      setError("No valid employee data found in CSV. Please check the format.");
      return;
    }

    setEmployees(prev => [...prev, ...validEmployees]);
    setSuccess(`Successfully imported ${validEmployees.length} employees`);
    
    setTimeout(() => setSuccess(""), 5000);
  }, [processCSVRow, setEmployees]);

  const handleFile = useCallback((file) => {
    setError("");
    setSuccess("");
    setParsing(true);
    setFileName(file.name);
    
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        setParsing(false);
        handleFileParse(results);
      },
      error: (err) => {
        setParsing(false);
        setError(`CSV parse error: ${err.message}`);
      }
    });
  }, [handleFileParse]);

  const downloadTemplate = useCallback(() => {
    const csvContent = [CSV_HEADERS.join(','), SAMPLE_DATA.join(',')].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employee_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  }, []);

  const handleFileSelect = useCallback((e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      setError("File size should be less than 5MB");
      return;
    }
    
    if (file.type !== 'text/csv' && !file.name.toLowerCase().endsWith('.csv')) {
      setError("Please upload a CSV file");
      return;
    }
    
    handleFile(file);
  }, [handleFile]);

  const resetFile = useCallback(() => {
    setFileName("");
    setError("");
    setSuccess("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  return (
    <div className="csv-upload-page">
      <header className="page-header">
        <div>
          <h1>Import Employees from CSV</h1>
          <p>Upload CSV file to import multiple employees at once</p>
        </div>
      </header>

      <section className="upload-section">
        <div className="upload-card">
          <div className="upload-header">
            <FileSpreadsheet size={48} />
            <h3>CSV Import</h3>
            <p>Upload a CSV file with employee data</p>
          </div>

          {error && (
            <div className="error-message" role="alert">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="success-message" role="status">
              <CheckCircle size={16} />
              <span>{success}</span>
            </div>
          )}

          <div className="upload-area">
            <div className="file-upload-container">
              {parsing ? (
                <div className="file-parsing">
                  <div className="spinner" aria-label="Processing"></div>
                  <p>Processing CSV file...</p>
                </div>
              ) : fileName ? (
                <div className="file-selected">
                  <FileSpreadsheet size={24} />
                  <div>
                    <p><strong>Selected file:</strong> {fileName}</p>
                    <button className="btn-text" onClick={resetFile}>
                      Choose different file
                    </button>
                  </div>
                </div>
              ) : (
                <label className="upload-zone" htmlFor="csv-upload-input">
                  <Upload size={32} />
                  <span className="upload-title">Click to browse or drag & drop</span>
                  <span className="file-hint">CSV files only (max 5MB)</span>
                  
                  <div className="upload-button-wrapper">
                    <span className="btn btn-primary">
                      <Upload size={16} />
                      Choose File
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      id="csv-upload-input"
                      accept=".csv"
                      onChange={handleFileSelect}
                      style={{ display: 'none' }}
                      aria-label="Select CSV file"
                    />
                  </div>
                </label>
              )}
            </div>
          </div>

          <div className="template-section">
            <h4>CSV Format Requirements</h4>
            <div className="format-info">
              <p><strong>Required columns:</strong> Name, Basic</p>
              <p><strong>Optional columns:</strong> EmployeeID (can be alphanumeric), Department, Designation, HRA, Conveyance, Other, PF, Tax, ProfessionalTax, BankName, BankAccount, IFSC, Email, Phone, PAN</p>
              <p><strong>Note:</strong> EmployeeID can contain letters and numbers (e.g., EMP001, DEV-2024, A123)</p>
            </div>
            
            <button className="btn btn-secondary" onClick={downloadTemplate}>
              <Download size={16} />
              Download Template CSV
            </button>
          </div>

          <div className="instructions">
            <h4>Instructions:</h4>
            <ol>
              <li>Download the template above</li>
              <li>Fill in employee data (at minimum: Name, Basic Salary)</li>
              <li>Save as CSV file</li>
              <li>Click "Choose File" button above to upload</li>
              <li>Imported employees can be edited later in the Employees page</li>
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}