
export function validate({
  loanAmount,
  interestRate,
  tenure,
  tenureUnit,
}) {
  const errors = {};

  // Loan amount validation
  if (loanAmount.trim() === "") {
    errors.loanAmount = "Loan amount is required.";
  } else {
    const amount = Number(loanAmount);

    if (!Number.isFinite(amount)) {
      errors.loanAmount = "Enter a valid loan amount.";
    } else if (amount < 1000) {
      errors.loanAmount = "Minimum loan amount is ₹1000";
    } else if (amount > 100000000) {
      errors.loanAmount = "Maximum loan amount is ₹10 crore.";
    }
  }

  // Interest rate validation
  if (interestRate.trim() === "") {
    errors.interestRate = "Interest rate is required.";
  } else {
    const rate = Number(interestRate);

    if (!Number.isFinite(rate)) {
      errors.interestRate = "Enter a valid interest rate.";
    } else if (rate < 0 || rate > 40) {
      errors.interestRate = "Interest rate must be between 0% and 40%.";
    }
  }

  // Tenure validation
  if (tenure.trim() === "") {
    errors.tenure = "Loan tenure is required.";
  } else {
    const duration = Number(tenure);

    if (!Number.isFinite(duration)) {
      errors.tenure = "Enter a valid tenure.";
    } else if (duration <= 0) {
      errors.tenure = "Tenure must be greater than zero.";
    } else if (tenureUnit === "years") {
      if (duration > 30) {
        errors.tenure = "Maximum tenure is 30 years.";
      } else if (!Number.isInteger(duration * 12)) {
        errors.tenure = "Enter a tenure that converts into whole months (e.g. 2.5 years).";
      }
    } else if (tenureUnit === "months") {
      if (!Number.isInteger(duration)) {
        errors.tenure = "Tenure in months must be a whole number.";
      } else if (duration > 360) {
        errors.tenure = "Maximum tenure is 360 months.";
      }
    } else {
      errors.tenure = "Select a valid tenure unit.";
    }
  }

  return errors;
}
