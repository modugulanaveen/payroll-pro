import React, { forwardRef, useMemo } from 'react';
import { FileText, Calendar, Banknote } from 'lucide-react';
import { formatINR, numberToWords } from '../utils/formatters';

const ClassicPayslip = forwardRef(({ employee, settings, selectedMonth, selectedYear }, ref) => {
  
  const currentDate = useMemo(() => new Date(), []);
  
  const employeeDetails = useMemo(() => [
    { label: 'Employee Name', value: employee.name || 'Employee Name' },
    { label: 'Employee ID', value: employee.employeeId || 'EMP001' },
    { label: 'Designation', value: employee.designation || 'Designation' },
    { label: 'Department', value: employee.department || 'Department' },
    { label: 'UAN Number', value: employee.uanNumber || 'Not Provided' },
    { label: 'PF Number', value: employee.pfNumber || 'Not Provided' },
    { label: 'Paid Days', value: employee.paidDays || 26 },
    { label: 'LOP Days', value: employee.lopDays || 0 }
  ], [employee]);

  const earnings = useMemo(() => [
    { label: 'Basic Salary', value: employee.basic || 0 },
    { label: 'House Rent Allowance', value: employee.hra || 0 },
    { label: 'Conveyance Allowance', value: employee.conveyance || 0 },
    { label: 'Other Allowances', value: employee.other || 0 }
  ], [employee]);

  const deductions = useMemo(() => [
    { label: 'Provident Fund', value: employee.pf || 0 },
    { label: 'Income Tax', value: employee.tax || 0 },
    { label: 'Professional Tax', value: employee.professionalTax || 0 },
    { label: 'Other Deductions', value: employee.otherDeductions || 0 }
  ], [employee]);

  return (
    <div ref={ref} className="payslip-content classic-template">
      <div className="classic-payslip">
        
        {/* Traditional Header */}
        <header className="classic-header">
          <div className="classic-company">
            <h2>{settings.companyName || 'COMPANY NAME'}</h2>
            <p className="classic-subtitle">SALARY PAYSLIP</p>
          </div>
          <div className="classic-period">
            <Calendar size={16} />
            <span>Pay Period: {selectedMonth} {selectedYear}</span>
          </div>
        </header>

        {/* Employee Details */}
        <div className="classic-details">
          {employeeDetails.map((detail, index) => (
            <div key={index} className="classic-detail-item">
              <strong>{detail.label}:</strong>
              <span>{detail.value}</span>
            </div>
          ))}
        </div>

        {/* Salary Table */}
        <table className="classic-salary-table">
          <thead>
            <tr>
              <th>EARNINGS</th>
              <th>AMOUNT (₹)</th>
              <th>DEDUCTIONS</th>
              <th>AMOUNT (₹)</th>
            </tr>
          </thead>
          <tbody>
            {[0, 1, 2, 3].map((index) => (
              <tr key={index}>
                <td>{earnings[index]?.label || ''}</td>
                <td>{formatINR(earnings[index]?.value)}</td>
                <td>{deductions[index]?.label || ''}</td>
                <td>{formatINR(deductions[index]?.value)}</td>
              </tr>
            ))}
            <tr className="classic-total-row">
              <td><strong>Total Earnings</strong></td>
              <td><strong>{formatINR(employee.gross || 0)}</strong></td>
              <td><strong>Total Deductions</strong></td>
              <td><strong>{formatINR(employee.deductions || 0)}</strong></td>
            </tr>
          </tbody>
        </table>

        {/* Net Pay Section */}
        <div className="classic-netpay">
          <div className="netpay-calculation">
            <h3>NET PAYABLE AMOUNT</h3>
            <p>Gross Earnings - Total Deductions</p>
          </div>
          <div className="netpay-amount">
            {formatINR(employee.net || 0)}
          </div>
        </div>

        {/* Amount in Words */}
        <div className="classic-amount-words">
          <strong>Amount in Words:</strong> {numberToWords(Math.floor(employee.net || 0))} Only
        </div>

        {/* Footer */}
        <footer className="classic-footer">
          <div className="footer-signature">
            <div className="signature-line"></div>
            <p>Authorized Signatory</p>
          </div>
          <div className="footer-info">
            <p>Generated on: {currentDate.toLocaleDateString('en-IN')}</p>
            <p>Document ID: PS-{employee.id?.slice(-8) || '00000000'}</p>
          </div>
        </footer>

      </div>
    </div>
  );
});

ClassicPayslip.displayName = "ClassicPayslip";
export default ClassicPayslip;