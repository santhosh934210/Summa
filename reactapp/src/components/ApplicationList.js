import React, { useEffect, useState } from "react";
import { getApplications } from "./APIServices";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function ApplicationList() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState("All");

  // Fetch applications once
  useEffect(() => {
    getApplications()
      .then((data) => {
        setApplications(data || []);
      })
      .catch((err) => {
        console.error("Error fetching applications:", err);
      });
  }, []);

  // Apply filter
  const filteredApplications = applications.filter((app) => {
    if (filter === "All") return true;
    return app.status?.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Loan Applications</h1>

      {/* Filter Dropdown */}
      <div className="mb-3">
        <label className="form-label text-secondary">Filter by status:</label>
        <select
          className="form-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          data-testid="status-filter"
        >
          <option value="All">All</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      {/* Applications Table */}
      <table className="table table-bordered table-striped" data-testid="applications-table">
        <thead className="table-dark">
           <tr>
            <th>Application ID</th>
            <th>Applicant Name</th>
            <th>Loan Type</th>
            <th>Amount</th>
            <th>Term (Months)</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredApplications.map((app) => (
            <tr key={app.id}>
              <td>{app.id}</td>
              <td>{app.fullName}</td>
              <td>{app.loanType?.name || app.loanPurpose}</td>
              <td>{app.loanAmount}</td>
              <td>{app.termMonths || "-"}</td>
              <td>{app.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Optional UI enhancement: View button below table */}
      {filteredApplications.length > 0 && (
        <div className="mt-3">
          {filteredApplications.map((app) => (
            <Link key={app.id} to={`/applications/${app.id}`} className="btn btn-primary btn-sm me-2 mb-2">
              View  {app.id}-{app.fullName}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default ApplicationList;