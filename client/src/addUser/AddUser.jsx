import React, { useState } from "react";
import "./addUser.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Adduser = () => {

  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Validate Inputs
  const validate = () => {
    let tempErrors = {};

    // Name Validation
    if (!user.name.trim()) {
      tempErrors.name = "Name is required";
    } else if (!/^[A-Za-z ]{3,}$/.test(user.name)) {
      tempErrors.name = "Name must be at least 3 characters & contain only letters";
    }

    // Email Validation
if (!user.email.trim()) {
  tempErrors.email = "Email is required";
} else if (
  !/^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z.-]+\.[a-zA-Z]{2,}$/.test(user.email) //
) {
  tempErrors.email = "Enter a valid email!! ";
}

    // Address Validation
    if (!user.address.trim()) {
      tempErrors.address = "Address is required";
    } else if (user.address.length < 5) {
      tempErrors.address = "Address must be at least 5 characters long";
    }

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  // Handle Input Change
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  // Submit Form
  const SubmitForm = async (e) => {
    e.preventDefault();

    if (!validate()) {
      console.log("Validation Failed");
      return;
    }

    try {
      await axios.post("http://localhost:8000/api/users", user);
      console.log("User created successfully");
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="addUser">
      <Link to="/" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> back
      </Link>

      <h3 className="h3">Add New User</h3>

      <form className="addUserForm" onSubmit={SubmitForm}>
        {/* Name */}
        <div className="inputGroup">
          <label>Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="off"
            value={user.name}
            onChange={inputHandler}
            placeholder="Enter Your Name"
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="inputGroup">
          <label>Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="off"
            onChange={inputHandler}
            placeholder="Enter Your Email"
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        {/* Address */}
        <div className="inputGroup">
          <label>Address:</label>
          <input
            type="text"
            id="address"
            name="address"
            autoComplete="off"
            onChange={inputHandler}
            placeholder="Enter Your Address"
          />
          {errors.address && <p className="error">{errors.address}</p>}
        </div>

        <div className="inputGroup">
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Adduser;
