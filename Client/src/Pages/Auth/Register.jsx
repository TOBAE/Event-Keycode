import  { useState } from 'react';
import { post } from "../../api/api";
import { Link, useNavigate } from 'react-router-dom';
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import './auth.css';

const Auth = () => {  
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Validate a single field
  const validateField = (name, value) => {
    if (name === "username") return value.trim().length >= 3 ? "" : "Username must be at least 3 characters";
    if (name === "email") return /^\S+@\S+\.\S+$/.test(value) ? "" : "Invalid email address";
    if (name === "password") return (value.length >= 8 && /[A-Z]/.test(value) && /[0-9]/.test(value)) ? "" : "Password must contain min 8 characters, 1 uppercase, 1 number";
    if (name === "confirmPassword") return value === formData.password ? "" : "Passwords must match";
 
    return "";
  };

  // Validation on change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  // Final check on submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalErrors = {};
    Object.keys(formData).forEach((key) => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) finalErrors[key] = errorMsg;   
    });

    if (Object.keys(finalErrors).length > 0) return setErrors(finalErrors);
    
    try {
      const payload = {
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,  
        confirmPassword: formData.confirmPassword,
      };

      const res = await post("/api/auth/register", payload);
      console.log("API RESPONSE:", res);

      if (res.success) {
        setMessage(res.message || "Registration successful");
        navigate("/dashboard"); // redirect to dashboard page
        console.log("Registration successful", res);

      } else {
        setErrors({ general: res.message || "Registration failed" });
      }
    } catch (err) {
      console.error("Registration error:", err);
      setErrors({ general: "Server error. Try again later." });
    }
  };

  return (
    <div className='auth_section'>
      <div className='auth_container'> 
        <h2>Register</h2>

        <form className="form signup" onSubmit={handleSubmit}>
          <div className="input_box">
            <input type="text" name="username" value={formData.username} onChange={handleChange} />
            <label><FaUser className="fa" /> Username</label>
            {errors.username && <p style={{ color: "red", margin: "5px 15px" }}>{errors.username}</p>}
          </div>

          <div className="input_box">
            <input type="email" name="email" value={formData.email} onChange={handleChange} />
            <label><FaEnvelope className="fa" /> Email</label>
            {errors.email && <p style={{ color: "red", margin: "5px 15px" }}>{errors.email}</p>}
          </div>

          <div className="input_box">
            <input type="password" name="password" value={formData.password} onChange={handleChange} />
            <label><FaLock className="fa" /> Password</label>
            {errors.password && <p style={{ color: "red", margin: "5px 15px" }}>{errors.password}</p>}
          </div>

          <div className="input_box">
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} />
            <label><FaLock className="fa" /> Confirm Password</label>
            {errors.confirmPassword && <p style={{ color: "red", margin: "5px 15px" }}>{errors.confirmPassword}</p>}
          </div>

          {errors.general && <p style={{ color: "red", margin: "5px 15px" }}>{errors.general}</p>}

          <div className="input_box">
            <input type="submit" value="Register" />
          </div>

          <p>Already have an account? <Link to='/login' className='link'>Login</Link></p>
        </form>

        {message && <p style={{ color: "green", marginTop: "10px" }}>{message}</p>}
      </div>
    </div>
  );
};

export default Auth;
