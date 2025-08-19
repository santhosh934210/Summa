import React, { useEffect, useState } from 'react';
import { getApplicationById } from './APIServices';
import { useParams, Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function ApplicationDetails() {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getApplicationById(id)
      .then((data) => {
        if (!data || Object.keys(data).length === 0) {
          setError('Application not found.');
        } else {
          setApp(data);
          setError(null);
        }
      })
      .catch((err) => {
        console.error('Error fetching application details:', err);
        setError(err.response?.data?.message || 'Failed to load application details.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return <span className="badge bg-success">{status}</span>;
      case 'Pending':
        return <span className="badge bg-warning text-dark">{status}</span>;
      case 'Rejected':
        return <span className="badge bg-danger">{status}</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };
   if (loading) return <div className="container mt-4">Loading application details...</div>;

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">[Error - You need to specify the message]</div>
        <Link to="/applications" className="btn btn-secondary mt-3">Back</Link>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Application Details</h2>
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title mb-3">{app.fullName}</h5>
          <div className="row mb-2">
            <div className="col-md-6"><strong>Email:</strong> {app.email}</div>
            <div className="col-md-6"><strong>Phone:</strong> {app.phoneNumber}</div>
          </div>
          <div className="row mb-2">
            <div className="col-md-6"><strong>Loan Type:</strong> {app.loanType || 'N/A'}</div>
            <div className="col-md-6"><strong>Loan Amount:</strong> {app.loanAmount}</div>
          </div>
          <div className="row mb-2">
            <div className="col-md-6"><strong>Term:</strong> {app.termMonths || 'N/A'} months</div>
            <div className="col-md-6"><strong>Status:</strong> {getStatusBadge(app.status)}</div>
          </div>
          {app.status === 'Rejected' && app.rejectionReason && (
            <div className="mt-3 text-danger">
              {`Reason for Rejection: ${app.rejectionReason}`}
            </div>
          )}
        </div>
      </div>
      <Link to="/applications" className="btn btn-secondary mt-4">Back</Link>
    </div>
  );
}