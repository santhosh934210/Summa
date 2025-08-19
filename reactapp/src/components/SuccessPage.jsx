import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
// import successImage from './assets/loan_success.png' // Assuming you have an image for success
function SuccessPage() {
  const navigate = useNavigate();

  useEffect(() =>{
    const timer = setTimeout(() => {
      navigate("/");
    }, 3000);
    return () => clearTimeout(timer);
  },[navigate])

 return (
  <div>
    <div className="container justiify-content-center text-center m-5">
      <div className="m-2 p-2">
        {/* <img src={successImage} alt="Success" /> */}
        <img src='reactapp/public/favicon.ico' alt='success'/>
        <br />
        <h2 className='mt-5'>Application Submitted Successfully!</h2>

      </div>
    </div>

  </div>
 )
}

export default SuccessPage
