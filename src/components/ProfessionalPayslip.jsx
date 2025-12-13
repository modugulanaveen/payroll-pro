import React, { forwardRef, useMemo } from 'react';
import { Building, Calendar, User, CreditCard, Banknote, Shield, FileText } from 'lucide-react';
import { formatINR, numberToWords } from '../utils/formatters';

const ProfessionalPayslip = forwardRef(({ 
  employee = {}, 
  settings = {}, 
  selectedMonth = '', 
  selectedYear = '' 
}, ref) => {
  
  // Calculate dates and values
  const currentDate = useMemo(() => new Date(), []);
  const payDate = useMemo(() => {
    const date = new Date();
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${selectedYear}`;
  }, [selectedYear]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
    } catch {
      return dateString;
    }
  };

  // Earnings breakdown
  const earnings = useMemo(() => [
    { label: 'Basic Salary', value: employee.basic || 0, color: '#3b82f6' },
    { label: 'House Rent Allowance', value: employee.hra || 0, color: '#60a5fa' },
    { label: 'Conveyance Allowance', value: employee.conveyance || 0, color: '#93c5fd' },
    { label: 'Other Allowances', value: employee.other || 0, color: '#bfdbfe' }
  ], [employee]);

  // Deductions breakdown
  const deductions = useMemo(() => [
    { label: 'Provident Fund (PF)', value: employee.pf || 0, color: '#ef4444' },
    { label: 'Income Tax (TDS)', value: employee.tax || 0, color: '#f87171' },
    { label: 'Professional Tax', value: employee.professionalTax || 0, color: '#fca5a5' },
    { label: 'Other Deductions', value: employee.otherDeductions || 0, color: '#fecaca' }
  ], [employee]);

  // Summary stats
  const summary = useMemo(() => ({
    gross: employee.gross || 0,
    totalDeductions: employee.deductions || 0,
    net: employee.net || 0,
    paidDays: employee.paidDays || 26,
    lopDays: employee.lopDays || 0,
    workingDays: 26
  }), [employee]);

  return (
    <div ref={ref} className="payslip-content professional-template">
      <div className="professional-payslip">
        
        {/* Header with Company Logo */}
        <header className="payslip-header">
          <div className="company-section">
            {settings.logoDataUrl ? (
              <img 
                src={settings.logoDataUrl} 
                alt="Company Logo" 
                className="company-logo" 
              />
            ) : (
              <div className="company-logo-placeholder">
                <Building size={32} />
              </div>
            )}
            <div className="company-info">
              <h2>{settings.companyName || 'Your Company'}</h2>
              <p className="company-address">{settings.address || 'Company Address'}</p>
              <div className="company-contacts">
                {settings.email && <span>{settings.email}</span>}
                {settings.phone && <span>• {settings.phone}</span>}
              </div>
            </div>
          </div>
          
          <div className="payslip-title-section">
            <h1>Salary Payslip</h1>
            <div className="pay-period">
              <Calendar size={16} />
              <span>{selectedMonth} {selectedYear}</span>
            </div>
            <div className="pay-date">Pay Date: {payDate}</div>
          </div>
        </header>

        <div className="section-divider"></div>

        {/* Employee Information Section */}
        <section className="employee-section">
          <div className="section-header">
            <User size={20} />
            <h3>Employee Information</h3>
          </div>
          
          <div className="employee-details-grid">
            <div className="detail-row">
              <span className="detail-label">Employee Name</span>
              <span className="detail-value">{employee.name || 'Employee Name'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Employee ID</span>
              <span className="detail-value">{employee.employeeId || 'EMP001'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Designation</span>
              <span className="detail-value">{employee.designation || 'Designation'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Department</span>
              <span className="detail-value">{employee.department || 'Department'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Date of Joining</span>
              <span className="detail-value">{formatDate(employee.joinDateISO) || '01/01/2023'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">PAN Number</span>
              <span className="detail-value">{employee.panNumber || 'ABCDE1234F'}</span>
            </div>
          </div>
        </section>

        {/* Bank & Statutory Information */}
        <section className="statutory-section">
          <div className="section-header">
            <Shield size={20} />
            <h3>Bank & Statutory Details</h3>
          </div>
          
          <div className="statutory-grid">
            <div className="statutory-item">
              <span className="statutory-label">Bank Name</span>
              <span className="statutory-value">{employee.bankName || 'Bank Name'}</span>
            </div>
            <div className="statutory-item">
              <span className="statutory-label">Account Number</span>
              <span className="statutory-value">****{employee.bankAccount?.slice(-4) || 'XXXX'}</span>
            </div>
            <div className="statutory-item">
              <span className="statutory-label">IFSC Code</span>
              <span className="statutory-value">{employee.bankIfsc || 'IFSC0000XXX'}</span>
            </div>
            <div className="statutory-item">
              <span className="statutory-label">UAN Number</span>
              <span className="statutory-value">{employee.uanNumber || '111111111111'}</span>
            </div>
            <div className="statutory-item">
              <span className="statutory-label">PF Number</span>
              <span className="statutory-value">{employee.pfNumber || 'PF/12345/1234567'}</span>
            </div>
          </div>
        </section>

        {/* Attendance Summary */}
        <section className="attendance-section">
          <div className="section-header">
            <Calendar size={20} />
            <h3>Attendance Summary</h3>
          </div>
          
          <div className="attendance-summary-grid">
            <div className="attendance-item">
              <div className="attendance-label">Total Working Days</div>
              <div className="attendance-value">{summary.workingDays}</div>
            </div>
            <div className="attendance-item paid">
              <div className="attendance-label">Paid Days</div>
              <div className="attendance-value">{summary.paidDays}</div>
            </div>
            <div className="attendance-item lop">
              <div className="attendance-label">Loss of Pay (LOP) Days</div>
              <div className="attendance-value">{summary.lopDays}</div>
            </div>
            <div className="attendance-item percentage">
              <div className="attendance-label">Attendance %</div>
              <div className="attendance-value">
                {Math.round((summary.paidDays / summary.workingDays) * 100)}%
              </div>
            </div>
          </div>
        </section>

        {/* Salary Breakdown - Two Column Layout */}
        <section className="salary-section">
          <div className="section-header">
            <CreditCard size={20} />
            <h3>Salary Breakdown</h3>
          </div>
          
          <div className="salary-breakdown-grid">
            {/* Earnings Column */}
            <div className="earnings-column">
              <h4 className="column-title">Earnings</h4>
              {earnings.map((earning, index) => (
                <div key={index} className="salary-item">
                  <div className="salary-label">{earning.label}</div>
                  <div className="salary-amount">{formatINR(earning.value)}</div>
                  <div 
                    className="salary-bar" 
                    style={{ 
                      width: `${(earning.value / summary.gross) * 100}%`,
                      backgroundColor: earning.color 
                    }}
                  ></div>
                </div>
              ))}
              <div className="salary-total">
                <div className="total-label">Total Earnings</div>
                <div className="total-amount">{formatINR(summary.gross)}</div>
              </div>
            </div>
            
            {/* Deductions Column */}
            <div className="deductions-column">
              <h4 className="column-title">Deductions</h4>
              {deductions.map((deduction, index) => (
                <div key={index} className="salary-item">
                  <div className="salary-label">{deduction.label}</div>
                  <div className="salary-amount">{formatINR(deduction.value)}</div>
                  <div 
                    className="salary-bar" 
                    style={{ 
                      width: `${(deduction.value / summary.totalDeductions) * 100 || 0}%`,
                      backgroundColor: deduction.color 
                    }}
                  ></div>
                </div>
              ))}
              <div className="salary-total">
                <div className="total-label">Total Deductions</div>
                <div className="total-amount">{formatINR(summary.totalDeductions)}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Net Salary Section */}
        <section className="net-salary-section">
          <div className="net-salary-container">
            <div className="net-salary-left">
              <h3>Net Payable Amount</h3>
              <p className="net-formula">Total Earnings - Total Deductions</p>
              <div className="amount-in-words">
                <strong>Amount in Words:</strong> {numberToWords(Math.floor(summary.net))} Only
              </div>
            </div>
            
            <div className="net-salary-right">
              <div className="net-amount-display">
                {formatINR(summary.net)}
              </div>
              <div className="net-amount-label">Net Salary</div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="payslip-footer">
          <div className="footer-signature">
            {settings.signatureImage ? (
              <img 
                src={settings.signatureImage} 
                alt="Signature" 
                className="signature-image"
              />
            ) : (
              <div className="signature-line"></div>
            )}
            <div className="signature-details">
              <p className="signatory-name">{settings.authorizedSignatory || 'Authorized Signatory'}</p>
              <p className="signatory-title">{settings.signatureTitle || 'Director'}</p>
              <p className="company-name">{settings.companyName || 'Your Company'}</p>
            </div>
          </div>
          
          <div className="footer-info">
            <p className="generated-info">
              Generated on: {currentDate.toLocaleDateString('en-IN')} at {currentDate.toLocaleTimeString('en-IN', {hour: '2-digit', minute:'2-digit'})}
            </p>
            <p className="footer-note">
              This is a computer generated payslip and does not require a physical signature.
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
});

ProfessionalPayslip.displayName = "ProfessionalPayslip";
export default ProfessionalPayslip;