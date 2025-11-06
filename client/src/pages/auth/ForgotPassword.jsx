import React, { useState } from 'react'
import "./auth.css";
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import axios from 'axios';
import { server } from '../../main';

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/user/forgot`, { email });

      toast.success(data.message);
      navigate("/login");
      setBtnLoading(false);
    } catch (error) {
      toast.error(error.response.data.message);
      setBtnLoading(false);
    }
  }

  return (
    <>
      <div className="container d-flex justify-content-center mt-5">
        <div className="col-lg-4 mt-5 border p-5 rounded">
          <form onSubmit={handleSubmit}>
            <h2 className='fs-3 text-center' style={{ color: "#8a4baf" }}>Forgot Password</h2>
            <div className="mb-4 mt-5">
              <label htmlFor="exampleInputEmail1" className="form-label">Enter Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" required />
            </div>
            <button disabled={btnLoading}>{btnLoading ? "Please Wait..." : "Forgot Password"}</button>
          </form>
        </div>
      </div>
    </>
  )
}

export default ForgotPassword
