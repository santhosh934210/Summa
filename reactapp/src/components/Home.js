import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
 return (
  <div>

   <div>
    <nav className="navbar navbar-expand-lg navbar-light bg-light justify-content-center" >

     <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
     </button>
     <div className="collapse navbar-collapse justify-content-center bg-info mb-1 p-2" id="navbarNav">
      <ul className="navbar-nav ">
       <li className="nav-item active ">
        <Link className="nav-link text-white" to="/">Home</Link>
       </li>
       <li className="nav-item">
        <Link className="nav-link text-white" to="/apply">Apply</Link>
       </li>
       <li className="nav-item">
        <Link className="nav-link text-white" to="/applications">Applications</Link>
       </li>
      </ul>
     </div>
    </nav>
    <br />

    <div className=" container card justify-content-center shadow" style={{ width: "47rem" }}>
     <div className="card-body text-center p-5">
      <h1 className="card-title">
       Welcome to the Loan Application and Approval System
      </h1>
      <br />
      <p className="card-text">
       This service allows you to submit loan applications check the status and for administrators to review and process applications efficiently. <br /><br />
       Use the navigation bar to apply, view application or check details.
      </p>
     </div>
    </div>
    
   </div>
  </div>
 )
}

export default Home
