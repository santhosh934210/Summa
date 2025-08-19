import axios from 'axios';

const BASE_URL = `${process.env.REACT_APP_API_BASE_URL}/api/applications`;


export async function getApplications(status) {
  const params = {};
  if (status && status !== 'All') {
    params.status = status;
  }
  const res = await axios.get(BASE_URL, { params });
  return res.data;
}

export async function submitLoanApplication(data) {
  console.log('API URL:', BASE_URL); // Debug log
  const res = await axios.post(BASE_URL, data);
  return res.data;
}

// Get a single application by ID
export async function getApplicationById(id) {
  console.log('Fetching application from:', `${BASE_URL}/${id}`);
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
}
