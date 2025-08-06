import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ApplicationList from '../components/ApplicationList';
import * as api from '../components/APIServices';
import { MemoryRouter } from 'react-router-dom';

const mockApps = [
  {
    id: 2,
    fullName: 'Jane Smith',
    loanAmount: 12000,
    loanPurpose: 'Personal',
    applicationDate: new Date('2023-01-03T14:10:00Z').toISOString(),
    status: 'Approved',
  },
  {
    id: 3,
    fullName: 'Mike Lee',
    loanAmount: 8500,
    loanPurpose: 'Business',
    applicationDate: new Date('2023-02-04T18:24:00Z').toISOString(),
    status: 'Pending',
  },
];

describe('ApplicationList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders applications and filters by status', async () => {
    jest.spyOn(api, 'getApplications').mockImplementation((status) => {
      if (!status || status === 'All') return Promise.resolve(mockApps);
      return Promise.resolve(mockApps.filter(a => a.status === status));
    });
    render(
      <MemoryRouter>
        <ApplicationList />
      </MemoryRouter>
    );
    await screen.findByText('Jane Smith');
    expect(screen.getByText('Mike Lee')).toBeInTheDocument();
    // Filter Approved
    fireEvent.change(screen.getByTestId('status-filter'), { target: { value: 'Approved' } });
    await waitFor(() => expect(screen.getByText('Jane Smith')).toBeInTheDocument());
    await waitFor(() => expect(screen.queryByText('Mike Lee')).not.toBeInTheDocument());
    // Filter Pending
    fireEvent.change(screen.getByTestId('status-filter'), { target: { value: 'Pending' } });
    await waitFor(() => expect(screen.getByText('Mike Lee')).toBeInTheDocument());
    await waitFor(() => expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument());
    // All
    fireEvent.change(screen.getByTestId('status-filter'), { target: { value: 'All' } });
    await screen.findByText('Jane Smith');
    expect(screen.getByText('Mike Lee')).toBeInTheDocument();
  });
});
