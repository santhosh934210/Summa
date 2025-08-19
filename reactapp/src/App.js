
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Apply from './components/LoanApplicationForm'
import Success from './components/SuccessPage'
import ApplicationList from './components/ApplicationList'
import ApplicationDetails from './components/ApplicationDetails';

function App() {
 return (
  <>
   <Router>
    <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/apply" element={<Apply />} />
     <Route path='/success' element={<Success />} />;
     <Route path="/applications" element={<ApplicationList />} />
     <Route path="/applications/:id" element={<ApplicationDetails /> } />
    </Routes>
   </Router>
  </>
  
 )
}

export default App
