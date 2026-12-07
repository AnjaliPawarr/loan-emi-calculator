# Loan EMI Calculator

A responsive Loan EMI Calculator built using React.js and Vite as part of the Credit Samadhaan Frontend Developer assessment.

The application helps users calculate monthly loan instalments, total interest payable, and total repayment amount based on their loan details.

## Live Demo

**Live Application:** To be added after deployment.


## Features

- Calculate monthly EMI.
- Calculate total interest payable.
- Calculate total payment amount.
- Support loan tenure in years and months.
- Field-specific input validation.
- Display meaningful error messages.
- Format currency in Indian Rupees (INR).
- Responsive user interface.
- Handle zero-interest loans.
- Separate calculation logic for easy testing.

## Technology Stack

- React.js
- JavaScript (ES6+)
- CSS3
- Vite
- Vitest
- Git and GitHub

## EMI Calculation Formula

For loans with a positive interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:

- P = Principal loan amount
- r = Monthly interest rate (annual rate / 12 / 100)
- n = Total number of monthly instalments

For a zero-interest loan:

`EMI = P / n`

The calculation logic is implemented in a separate utility function using numerically stable JavaScript mathematical functions.

## Validation Rules and Design Decisions

| Field | Validation rule | Reason |
|---|---|---|
| Loan Amount | ₹1,000 – ₹10 crore | Supports small and large loan scenarios while keeping inputs within sensible limits |
| Annual Interest Rate | 0% – 40% | Provides a bounded range for realistic calculator scenarios and supports zero-interest calculations |
| Tenure (Years) | 1 – 30 years | Supports long-term loan scenarios |
| Tenure (Months) | 1 – 360 months | Supports common monthly repayment periods, including 18 and 30 months |

Additional validation:

- Empty fields are not accepted.
- Negative values are rejected.
- Tenure in months must be a whole number.
- Tenure in years must convert into whole months.

These are application-level assumptions for the assessment, not claims about universal lending limits.

## Code Structure

```text
src/
├── components/
│   └── EmiCalculator.jsx
│
├── utils/
│   ├── calculateEmi.js
│   ├── formatINR.js
│   ├── validate.js
│   └── calculateEmi.test.js
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Design Decisions

- **Separation of concerns:** EMI calculation, validation, and currency formatting are implemented in separate utility files.
- **Pure calculation function:** The `calculateEmi` function is independent of React UI, making it easier to test and maintain.
- **Button-based calculation:** Results are displayed when the user clicks the Calculate EMI button. This approach ensures that inputs are validated before calculation.
- **Accessibility:** Input fields have associated labels and accessible validation messages.
- **Currency formatting:** `Intl.NumberFormat` is used to display amounts in Indian currency format.

## Automated Testing

The project uses Vitest for automated unit testing.

Four test scenarios are covered:

| Test case | Expected result |
|---|---|
| ₹1,00,000 at 12% for 12 months | EMI ≈ ₹8,884.88; Interest ≈ ₹6,618.55 |
| ₹1,20,000 at 0% for 12 months | EMI = ₹10,000; Interest = ₹0 |
| ₹1,00,000 at 0.01% for 12 months | Finite EMI and interest values |
| Invalid calculation inputs | Error is thrown |

**Test Result:** 4/4 tests passed.

## Run Locally

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd loan-emi-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run automated tests:

```bash
npm test
```

## Assumptions and Future Improvements

- Calculations retain their full JavaScript precision internally.
- Currency values are rounded only for display, not during the EMI calculation.
- The calculator provides estimated repayment values and does not include additional lender fees or charges.

Future improvements:

- Monthly loan amortization schedule.
- Principal vs. interest breakdown chart.
- Downloadable repayment schedule.
- Additional calculation tests and UI tests.

## Author

**Anjali Pawar**

GitHub: https://github.com/AnjaliPawarr

Built as part of the Credit Samadhaan Frontend Developer assessment.