import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { UserData } from '../../context/UserContext';

const Verify = () => {
  const [otp, setOtp] = useState("");
  const { btnLoading, verifyOtp } = UserData();

  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    await verifyOtp(Number(otp), navigate);
  }
  return (
    <>
      <div className="container d-flex justify-content-center mt-5">
        <div className="col-lg-4 mt-5 border p-5 rounded">
          <form onSubmit={submitHandler}>
            <h1 className='fs-3 text-center' style={{ color: "#8a4baf" }}>Verify Account</h1>
            <div className="mb-4 mt-5">
              <label htmlFor="exampleInputEmail1" className="form-label">OTP</label>
              <input type="number" value={otp} onChange={(e) => setOtp(e.target.value)} className="form-control" required />
            </div>
            <button disabled={btnLoading} type="submit" style={{ width: "100%" }}>
              {btnLoading ? "Please Wait..." : "Verify"}
            </button>
            <p className='mt-3 d-flex gap-2'>Go to <NavLink to="/login">Login</NavLink> Page</p>
          </form>
        </div>
      </div>
    </>
  )
}

export default Verify
