import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./auth.css";
import { UserData } from "../../context/UserContext";

const Register = () => {
  const navigate = useNavigate();
  const { btnLoading, registerUser } = UserData();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await registerUser(name, email, password, navigate);
  };

  return (
    <>
      <div className="container d-flex justify-content-center">
        <div className="col-lg-4 mt-4 border p-5 rounded">
          <form onSubmit={submitHandler}>
            <h1 className="fs-3 text-center" style={{ color: "#8a4baf" }}>
              Register
            </h1>
            <div className="mb-3 mt-3">
              <label htmlFor="exampleName" className="form-label">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3 mt-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
                aria-describedby="emailHelp"
                required
              />
            </div>
            <div className="mb-4 mt-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                required
              />
            </div>
            <button
              type="submit"
              disabled={btnLoading}
              style={{ width: "100%" }}
            >
              {btnLoading ? "Please wait..." : "Register"}
            </button>
            <p className="mt-3 d-flex gap-2">
              Already have an account? <NavLink to="/login">Login</NavLink>
            </p>
          </form>
        </div>
      </div>
    </>
  );
};

export default Register;
