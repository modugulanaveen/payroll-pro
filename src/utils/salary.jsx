// Make sure this function includes the new fields
export function computeSalary(employee) {
  if (!employee) return null;
  
  // Ensure all values are numbers
  const safeParse = (value) => {
    if (value === null || value === undefined) return 0;
    const num = Number(value);
    return isNaN(num) ? 0 : Math.max(0, num);
  };

  const basic = safeParse(employee.basic);
  const hra = safeParse(employee.hra);
  const conveyance = safeParse(employee.conveyance);
  const other = safeParse(employee.other);
  const pf = safeParse(employee.pf);
  const tax = safeParse(employee.tax);
  const professionalTax = safeParse(employee.professionalTax);
  const otherDeductions = safeParse(employee.otherDeductions);
  
  // New fields
  const paidDays = safeParse(employee.paidDays) || 26;
  const lopDays = safeParse(employee.lopDays) || 0;

  // Calculate totals
  const gross = basic + hra + conveyance + other;
  const totalDeductions = pf + tax + professionalTax + otherDeductions;
  const net = Math.max(0, gross - totalDeductions);

  return {
    ...employee,
    basic,
    hra,
    conveyance,
    other,
    pf,
    tax,
    professionalTax,
    otherDeductions,
    paidDays,
    lopDays,
    gross,
    deductions: totalDeductions,
    net
  };
}