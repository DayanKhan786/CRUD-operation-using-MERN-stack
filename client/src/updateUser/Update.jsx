import React, { useEffect, useState } from "react";
import "./update.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";

const Updateuser = () => {
  const users = {
    name: "",
    email: "",
    address: "",
  };

  const [user, setUser] = useState(users);
  const navigate = useNavigate();
  const { id } = useParams();

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  useEffect(() => {
    axios
      .get(`http://localhost:8000/api/users/${id}`)
      .then((response) => {
        setUser(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  const SubmitForm = async (e) => {
    e.preventDefault();

    // ---- 🚨 Validation ----
    if (!user.name || !user.email || !user.address) {
      toast.error("⚠️ Please fill all fields before updating!", {
        position: "top-center",
      });
      return;
    }

    await axios
      .put(`http://localhost:8000/api/users/${id}`, user)
      .then((response) => {
        toast.success("✔️ User updated successfully!", {
          position: "top-center",
        });
        navigate("/");
      })
      .catch((error) => {
        toast.error("❌ Failed to update user!");
        console.log(error);
      });
  };

  // ---- Disable button logic ----
  const isDisabled = !user.name || !user.email || !user.address;

  return (
    <div className="addUser">

      <Toaster position="top-center" />

      <Link to="/" type="button" className="btn btn-secondary">
        <i className="fa-solid fa-backward"></i> Back
      </Link>

      <h3 className="h3">Update User</h3>

      <form className="addUserForm" onSubmit={SubmitForm}>
        <div className="inputGroup">
          <label htmlFor="Name">Name:</label>
          <input
            type="Text"
            id="name"
            value={user.name}
            onChange={inputHandler}
            name="name"
            autoComplete="off"
            placeholder="Enter Your Name"
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="Email">Email:</label>
          <input
            type="email"
            id="email"
            value={user.email}
            onChange={inputHandler}
            name="email"
            autoComplete="off"
            placeholder="Enter Your Email"
          />
        </div>

        <div className="inputGroup">
          <label htmlFor="Address">Address:</label>
          <input
            type="Text"
            id="address"
            value={user.address}
            onChange={inputHandler}
            name="address"
            autoComplete="off"
            placeholder="Enter Your Address"
          />
        </div>

        <div className="inputGroup">
          <button type="submit" disabled={isDisabled} className="btn btn-primary">
            Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default Updateuser;
