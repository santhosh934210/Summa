import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import ApplicationDetails from '../components/ApplicationDetails';
import * as api from '../components/APIServices';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

describe('ApplicationDetails', () => {
  beforeEach(() => { jest.clearAllMocks(); });

  function renderDetails(id = '4') {
    return render(
      <MemoryRouter initialEntries={[`/applications/${id}`]}>
        <Routes>
          <Route path="/applications/:id" element={<ApplicationDetails />} />
        </Routes>
      </MemoryRouter>
    );
  }

  test('shows details for an approved application', async () => {
    jest.spyOn(api, 'getApplicationById').mockResolvedValue({
      id: 4,
      fullName: 'Lisa Tan',
      email: 'lisa@b.com',
      phoneNumber: '1122334455',
      loanAmount: 16500,
      loanPurpose: 'Home',
      employmentStatus: 'Self-employed',
      annualIncome: 72000,
      applicationDate: new Date('2023-05-11T10:22:00Z').toISOString(),
      status: 'Approved',
      rejectionReason: null,
    });
    renderDetails('4');
    await screen.findByText(/Lisa Tan/);
    expect(screen.getByText('lisa@b.com')).toBeInTheDocument();
    expect(screen.getByText('Approved')).toBeInTheDocument();
    expect(screen.queryByText(/Reason for Rejection/)).not.toBeInTheDocument();
  });

  test('shows rejection reason for Rejected apps', async () => {
    jest.spyOn(api, 'getApplicationById').mockResolvedValue({
      id: 5,
      fullName: 'Hank Q',
      email: 'h@x.com',
      phoneNumber: '9988776655',
      loanAmount: 25000,
      loanPurpose: 'Education',
      employmentStatus: 'Student',
      annualIncome: 18000,
      applicationDate: new Date('2023-06-12T11:12:00Z').toISOString(),
      status: 'Rejected',
      rejectionReason: 'Insufficient income for requested loan amount',
    });
    renderDetails('5');
    await screen.findByText(/Hank Q/);
    await screen.findByText(/Reason for Rejection: Insufficient income/);
    await screen.findByText('Rejected');
  });
});
