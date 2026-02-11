import React, { useState } from "react";
import "./Login.scss";

const Login = () => {
  const [isRegister, setIsRegister] = useState(true);
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    dob: "",
    age: "",
    password: "",
    confirmPassword: "",
    image: null,
  });
  const [loginData, setLoginData] = useState({
    name: "",
    password: "",
  });
  const [error, setError] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Calculate age automatically
  const calculateAge = (dob) => {
    if (!dob) return "";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleRegisterChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "dob") {
      setRegisterData({
        ...registerData,
        dob: value,
        age: calculateAge(value),
      });
    } else if (name === "image") {
      setRegisterData({ ...registerData, image: files[0] });
    } else {
      setRegisterData({ ...registerData, [name]: value });
    }
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (registerData.password !== registerData.confirmPassword) {
      setError("Password and Confirm Password do not match!");
      return;
    }
    alert("Registered successfully!");
    console.log(registerData);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    alert("Logged in successfully!");
    console.log(loginData);
  };

  const toggleForms = () => {
    setIsRegister(!isRegister);
    setError("");
  };

  const removeImage = () => {
    setRegisterData({ ...registerData, image: null });
    document.getElementById("imageInput").value = "";
  };

  return (
    <div className="Login">
      {/* Description on the right */}
      <div className="description">
        <h3>Welcome! 👋</h3>
        <p>
         Get started with us and save everything related to your family for later...
        </p>
        <span className="arrow">→</span>
      </div>

      {/* Register or Login form */}
      {isRegister ? (
       // 
        <form className="form" onSubmit={handleLoginSubmit}>
          <h2>Login</h2>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={loginData.name}
            onChange={handleLoginChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleLoginChange}
            required
          />
          <button type="submit">Login</button>
          <p className="toggle">
            Don't have an account? <span onClick={toggleForms}>Register</span>
          </p>
        </form>
      ) : (
         <form className="form" onSubmit={handleRegisterSubmit}>
          <h2>Create Account</h2>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={registerData.name}
            onChange={handleRegisterChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={registerData.email}
            onChange={handleRegisterChange}
            required
          />
          <div className="age">
            <input
              type="date"
              name="dob"
              placeholder="Date of Birth"
              className="date"
              value={registerData.dob}
              onChange={handleRegisterChange}
              required
            />
            <input
              type="number"
              name="age"
              className="ageInput"
              placeholder="Your Age"
              value={registerData.age}
              readOnly
            />
          </div>

          {/* Password field with show/hide */}
          <div className="passwordField">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={registerData.password}
              onChange={handleRegisterChange}
              required
            />
            <button
              type="button"
              className="showBtn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <div className="passwordField">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={registerData.confirmPassword}
              onChange={handleRegisterChange}
              required
            />
            <button
              type="button"
              className="showBtn"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>

          {/* Image input & preview */}
          <div className="imageUpload">
            <input
              id="imageInput"
              type="file"
              name="image"
              onChange={handleRegisterChange}
              accept="image/*"
            />
            {registerData.image && (
              <div className="preview">
                <img
                  src={URL.createObjectURL(registerData.image)}
                  alt="Preview"
                />
                <button type="button" onClick={removeImage}>
                  Remove
                </button>
              </div>
            )}
          </div>

          {error && <div className="error">{error}</div>}
          <button type="submit">Register</button>
          <p className="toggle">
            Already have an account? <span onClick={toggleForms}>Login</span>
          </p>
        </form>
        
      )}
    </div>
  );
};

export default Login;
