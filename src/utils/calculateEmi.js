
export function calculateEmi(principal, annualRate, months) {
  // Validate calculation inputs
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isInteger(months) ||
    principal <= 0 ||
    annualRate < 0 ||
    months <= 0
  ) {
    throw new Error("Invalid EMI calculation inputs.");
  }

  const monthlyRate = annualRate / 12 / 100;

  let emi;

  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    // Numerically stable EMI formula
    const denominator =
      -Math.expm1(-months * Math.log1p(monthlyRate));

    emi = (principal * monthlyRate) / denominator;
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  if (
    !Number.isFinite(emi) ||
    !Number.isFinite(totalPayment) ||
    !Number.isFinite(totalInterest)
  ) {
    throw new Error("Calculation result is not finite.");
  }

  return {
    emi,
    totalPayment,
    totalInterest,
  };
}
