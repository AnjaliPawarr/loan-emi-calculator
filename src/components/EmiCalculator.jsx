import { useState } from "react";
import { calculateEmi } from "../utils/calculateEmi";
import { formatINR } from "../utils/formatINR";
import { validate } from "../utils/validate";

function EmiCalculator() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [tenureUnit, setTenureUnit] = useState("years");

  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const validationErrors = validate({
      loanAmount,
      interestRate,
      tenure,
      tenureUnit,
    });

    setErrors(validationErrors);
    setResult(null);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const principal = Number(loanAmount);
    const rate = Number(interestRate);

    const months =
      tenureUnit === "years"
        ? Number(tenure) * 12
        : Number(tenure);

    try {
      const emiResult = calculateEmi(
        principal,
        rate,
        months
      );

      setResult(emiResult);
    } catch {
      setErrors({
        calculation: "Unable to calculate EMI. Please check your inputs.",
      });
    }
  };

  return (
    <div className="calculator">
      <h1>Loan EMI Calculator</h1>

      <p className="subtitle">
        Calculate your monthly loan installments easily.
      </p>

      <div className="input-group">
        <label htmlFor="loanAmount">Loan Amount (₹)</label>

        <input
          id="loanAmount"
          type="number"
          value={loanAmount}
          placeholder="Enter loan amount"
          min="1000"
          max="100000000"
          onChange={(e) => setLoanAmount(e.target.value)}
          aria-invalid={Boolean(errors.loanAmount)}
          aria-describedby={errors.loanAmount ? "loanAmount-error" : undefined}
        />

        {errors.loanAmount && (
          <p id="loanAmount-error" className="error" role="alert">
            {errors.loanAmount}
          </p>
        )}
      </div>

      <div className="input-group">
        <label htmlFor="interestRate">
          Annual Interest Rate (%)
        </label>

        <input
          id="interestRate"
          type="number"
          value={interestRate}
          placeholder="Enter interest rate"
          min="0"
          max="40"
          step="any"
          onChange={(e) => setInterestRate(e.target.value)}
          aria-invalid={Boolean(errors.interestRate)}
          aria-describedby={errors.interestRate ? "interestRate-error" : undefined}
        />

        {errors.interestRate && (
          <p id="interestRate-error" className="error" role="alert">
            {errors.interestRate}
          </p>
        )}
      </div>

      <div className="input-group">
        <label htmlFor="tenure">Loan Tenure</label>

        <div className="tenure-controls">
          <input
            id="tenure"
            type="number"
            value={tenure}
            placeholder="Enter tenure"
            min="1"
            max={tenureUnit === "years" ? "30" : "360"}
            step="any"
            onChange={(e) => setTenure(e.target.value)}
            aria-invalid={Boolean(errors.tenure)}
            aria-describedby={errors.tenure ? "tenure-error" : undefined}
          />

          <select
            value={tenureUnit}
            onChange={(e) => {
              setTenureUnit(e.target.value);
              setResult(null);
              setErrors({});
            }}
            aria-label="Tenure unit"
          >
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>

        {errors.tenure && (
          <p id="tenure-error" className="error" role="alert">
            {errors.tenure}
          </p>
        )}
      </div>

      <button onClick={handleCalculate}>
        Calculate EMI
      </button>

      {errors.calculation && (
        <p className="error" role="alert">
          {errors.calculation}
        </p>
      )}

      {result && (
        <div className="result" aria-live="polite">
          <h2>Loan Summary</h2>

          <div className="result-row">
            <span>Monthly EMI:</span>
            <strong>{formatINR(result.emi)}</strong>
          </div>

          <div className="result-row">
            <span>Total Interest:</span>
            <strong>{formatINR(result.totalInterest)}</strong>
          </div>

          <div className="result-row">
            <span>Total Payment:</span>
            <strong>{formatINR(result.totalPayment)}</strong>
          </div>
        </div>
      )}
    </div>
  );
}

export default EmiCalculator;

