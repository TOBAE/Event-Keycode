import React, { useState } from 'react';
import { post } from "../../api/api";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaLock } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({username: '', password: ''});
  const [errors, setErrors] = useState({});

  // Validation logic
  const validateField = (name, value) => {
    let errorMsg = "";

    if (name === "username") {
      if (!value.trim()) {
        errorMsg = "Username is required";
      } else if (value.length < 3) {
        errorMsg = "Username must be at least 3 characters";
      }
    }

    if (name === "password") {
      if (!value) {
        errorMsg = "Password is required";
      } else if (value.length < 8) {
        errorMsg = "Password must be at least 8 characters";
      } else if (!/[A-Z]/.test(value)) {
        errorMsg = "Password must contain at least one uppercase letter";
      } else if (!/[0-9]/.test(value)) {
        errorMsg = "Password must contain at least one number";
      }
    }

    return errorMsg;
  };

  // Handle typing (real-time validation)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // validate as user types
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // final validation before submit
    let finalErrors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) {
        finalErrors[key] = errorMsg;
      }
    });

    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      return;
    }

    try {
      const payload = {
        emailOrUsername: formData.username,
        password: formData.password,
      };
      // 🔥 Call your backend
      const res = await post("/api/auth/login", payload);

      if (res.success) {
        console.log("Login successful ", res);
        // store token/cookie if returned
        localStorage.setItem("token", res.token);
        navigate("/dashboard");
      } else {
        setErrors({ general: res.message || "Login failed" });
      }
    } catch (err) {
      console.error("Login error:", err);
      setErrors({ general: "Server error. Try again later." });
    }
  };

  return (
    <div className='auth_section'>
      <div className='auth_container login_auth_container'> 
        <h2>Login</h2>

        <form className="form signup" onSubmit={handleSubmit}>
          <div className="input_box">
            <input
              type="text"
              id='signup_Uname'
              name="username"
              value={formData.username}
              onChange={handleChange}
            />
            <label><FaUser className="fa" /> Username</label>
            {errors.username && <p style={{ color: "red", margin: "5px 15px" }}>{errors.username}</p>}
          </div>

          <div className="input_box">
            <input
              type="password"
              id='password'
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            <label><FaLock className="fa" /> Password</label>
            {errors.password && <p style={{ color: "red", margin: "5px 15px" }}>{errors.password}</p>}
          </div>

          {errors.general && <p className="error">{errors.general}</p>}

          <div className="input_box">
            <input type="submit" value="Login" />
          </div>

          <p>Don't have an account? <Link to='/register' className='link'>Register</Link></p>
        </form>
      </div>
    </div>
  );
}

export default Login;
