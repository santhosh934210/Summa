import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

// All routes are handled by Router in App, so render it as is.
describe('App routing/integration', () => {
  test('renders Home on /', () => {
    window.history.pushState({}, '', '/');
    render(<App />);
    expect(screen.getByText(/Welcome to the Loan Application/)).toBeInTheDocument();
  });

  test('renders LoanApplicationForm on /apply', () => {
    window.history.pushState({}, '', '/apply');
    render(<App />);
    expect(screen.getByText(/Loan Application Form/)).toBeInTheDocument();
  });

  test('renders ApplicationList on /applications', () => {
    window.history.pushState({}, '', '/applications');
    render(<App />);
    expect(screen.getByText(/Loan Applications/)).toBeInTheDocument();
  });
});
