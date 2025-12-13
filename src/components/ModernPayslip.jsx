import React, { forwardRef, useMemo } from 'react';
import { TrendingUp, PieChart, CreditCard, User } from 'lucide-react';
import { formatINR, numberToWords } from '../utils/formatters';

const ModernPayslip = forwardRef(({ 
  employee = {}, 
  settings = {}, 
  selectedMonth = '', 
  selectedYear = '' 
}, ref) => {
  
  const currentDate = useMemo(() => new Date(), []);
  
  const summary = useMemo(() => ({
    basic: employee.basic || 0,
    hra: employee.hra || 0,
    conveyance: employee.conveyance || 0,
    other: employee.other || 0,
    pf: employee.pf || 0,
    tax: employee.tax || 0,
    professionalTax: employee.professionalTax || 0,
    otherDeductions: employee.otherDeductions || 0,
    gross: employee.gross || 0,
    deductions: employee.deductions || 0,
    net: employee.net || 0,
    paidDays: employee.paidDays || 26,
    lopDays: employee.lopDays || 0
  }), [employee]);

  return (
    <div ref={ref} className="payslip-content modern-template">
      <div className="modern-payslip">
        
        {/* Minimal Header */}
        <header className="modern-header">
          <div className="modern-company">
            <h2>{settings.companyName || 'Company'}</h2>
            <p>Salary Payslip • {selectedMonth} {selectedYear}</p>
          </div>
          <div className="modern-employee">
            <User size={20} />
            <span>{employee.name || 'Employee'}</span>
          </div>
        </header>

        {/* Quick Stats */}
        <div className="modern-stats">
          <div className="stat-item primary">
            <TrendingUp size={20} />
            <div>
              <div className="stat-label">Net Salary</div>
              <div className="stat-value">{formatINR(summary.net)}</div>
            </div>
          </div>
          <div className="stat-item success">
            <PieChart size={20} />
            <div>
              <div className="stat-label">Gross Salary</div>
              <div className="stat-value">{formatINR(summary.gross)}</div>
            </div>
          </div>
          <div className="stat-item info">
            <CreditCard size={20} />
            <div>
              <div className="stat-label">Deductions</div>
              <div className="stat-value">{formatINR(summary.deductions)}</div>
            </div>
          </div>
        </div>

        {/* Salary Breakdown - Compact */}
        <div className="modern-breakdown">
          <div className="breakdown-column">
            <h4>Earnings</h4>
            <div className="breakdown-item">
              <span>Basic Salary</span>
              <span>{formatINR(summary.basic)}</span>
            </div>
            <div className="breakdown-item">
              <span>HRA</span>
              <span>{formatINR(summary.hra)}</span>
            </div>
            <div className="breakdown-item">
              <span>Conveyance</span>
              <span>{formatINR(summary.conveyance)}</span>
            </div>
            <div className="breakdown-item">
              <span>Other Allowances</span>
              <span>{formatINR(summary.other)}</span>
            </div>
            <div className="breakdown-total">
              <span>Total Earnings</span>
              <span>{formatINR(summary.gross)}</span>
            </div>
          </div>
          
          <div className="breakdown-column">
            <h4>Deductions</h4>
            <div className="breakdown-item">
              <span>Provident Fund</span>
              <span>{formatINR(summary.pf)}</span>
            </div>
            <div className="breakdown-item">
              <span>Income Tax</span>
              <span>{formatINR(summary.tax)}</span>
            </div>
            <div className="breakdown-item">
              <span>Professional Tax</span>
              <span>{formatINR(summary.professionalTax)}</span>
            </div>
            <div className="breakdown-item">
              <span>Other Deductions</span>
              <span>{formatINR(summary.otherDeductions)}</span>
            </div>
            <div className="breakdown-total">
              <span>Total Deductions</span>
              <span>{formatINR(summary.deductions)}</span>
            </div>
          </div>
        </div>

        {/* Net Pay */}
        <div className="modern-netpay">
          <div className="netpay-info">
            <h3>Net Payable Amount</h3>
            <p>{numberToWords(Math.floor(summary.net))} Only</p>
          </div>
          <div className="netpay-amount">
            {formatINR(summary.net)}
          </div>
        </div>

        {/* Footer */}
        <footer className="modern-footer">
          <p>Generated on {currentDate.toLocaleDateString('en-IN')}</p>
          <p>{settings.companyName} • Computer Generated Document</p>
        </footer>

      </div>
    </div>
  );
});

ModernPayslip.displayName = "ModernPayslip";
export default ModernPayslip;