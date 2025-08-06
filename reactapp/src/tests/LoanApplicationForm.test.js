import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import LoanApplicationForm from '../components/LoanApplicationForm';
import * as api from '../components/APIServices';

describe('LoanApplicationForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('shows validation errors and blocks submit on invalid input', async () => {
    render(<LoanApplicationForm />);
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'ab' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'notanemail' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '1234' } });
    fireEvent.change(screen.getByLabelText(/Loan Amount/i), { target: { value: '900' } });
    fireEvent.change(screen.getByLabelText(/Annual Income/i), { target: { value: '' } });
    fireEvent.click(screen.getByText(/Submit/i));
    await screen.findByText(/Name must be at least 3 characters/);
    await screen.findByText(/valid email/);
    await screen.findByText(/Phone number must be 10 digits/);
    await screen.findByText(/Loan amount must be between/);
    await screen.findByText(/Annual income is required/);
  });

  test('submits form if valid, shows success and calls API', async () => {
    jest.spyOn(api, 'submitLoanApplication').mockImplementation(() => Promise.resolve({ id: 777 }));
    render(<LoanApplicationForm />);
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Alice Doe' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'alice@example.com' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '1234567890' } });
    fireEvent.change(screen.getByLabelText(/Loan Amount/i), { target: { value: '2000' } });
    fireEvent.change(screen.getByLabelText(/Loan Purpose/i), { target: { value: 'Business' } });
    fireEvent.change(screen.getByLabelText(/Employment Status/i), { target: { value: 'Student' } });
    fireEvent.change(screen.getByLabelText(/Annual Income/i), { target: { value: '40000' } });
    fireEvent.click(screen.getByText(/Submit/i));
    await waitFor(() => expect(api.submitLoanApplication).toHaveBeenCalledWith({
      fullName: 'Alice Doe',
      email: 'alice@example.com',
      phoneNumber: '1234567890',
      loanAmount: 2000,
      loanPurpose: 'Business',
      employmentStatus: 'Student',
      annualIncome: 40000
    }));
    await screen.findByText('Loan application submitted successfully!');
  });

  test('displays backend error message near submit', async () => {
    jest.spyOn(api, 'submitLoanApplication').mockImplementation(() => Promise.reject(new Error('Loan amount must be between $1,000 and $50,000')));
    render(<LoanApplicationForm />);
    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Alice Doe' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'alice@example.com' } });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), { target: { value: '1234567890' } });
    fireEvent.change(screen.getByLabelText(/Loan Amount/i), { target: { value: '0' } });
    fireEvent.change(screen.getByLabelText(/Annual Income/i), { target: { value: '40000' } });
    fireEvent.click(screen.getByText(/Submit/i));
    await screen.findByText(/Loan amount must be between \$1,000 and \$50,000/);
  });
});
