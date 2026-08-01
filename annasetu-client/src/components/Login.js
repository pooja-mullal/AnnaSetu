import { useState } from "react";
import axios from "axios";
import logo from "../assets/logo1.png";
import {
  useNavigate,
  Link
} from "react-router-dom";

import { jwtDecode } from "jwt-decode";

import foodImage from "../assets/food.png";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const handleChange = (e) => {

    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };

  const loginUser = async () => {

    try {

      const response = await axios.post(
        "http://localhost:8080/login",
        user
      );

      localStorage.setItem(
        "token",
        response.data
      );

      const decoded =
        jwtDecode(response.data);

      const role = decoded.role;

      alert("Login Successful");

      if(role === "DONOR") {

        navigate("/donor-dashboard");
      }

      else if(role === "NGO") {

        navigate("/ngo-dashboard");
      }

      else if(role === "ADMIN") {

        navigate("/admin-dashboard");
      }

    } catch(error) {

      console.log(error);

      alert("Invalid Credentials");
    }
  };

  return (

  <div className="container-fluid">

    <div className="row min-vh-100">

      {/* LEFT SIDE */}

      <div
        className="col-md-5 d-flex align-items-center justify-content-center"
        style={{
          backgroundColor: "#f8f9fa"
        }}
      >

        <div style={{ width: "70%" }}>
          <img
  src={logo}
  alt="Logo"
  style={{
    width: "110px",
    marginBottom: "20px"
  }}
/>
          <h1 className="fw-bold mb-3">
            Welcome Back
          </h1>

          <p className="text-muted mb-4">
            Login to continue sharing food
            and helping others.
          </p>

          {/* Username */}

          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            className="form-control mb-3"
            value={user.username}
            onChange={handleChange}
          />

          {/* Password */}

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="form-control mb-4"
            value={user.password}
            onChange={handleChange}
          />

          {/* Login Button */}

          <button
            className="btn w-100 text-white"
            style={{
              background:
                "linear-gradient(to right, #36d1dc, #5b86e5)"
            }}
            onClick={loginUser}
          >
            Login
          </button>

          {/* Register Link */}

          <p className="mt-4">

            Don't have an account?

            <Link
              to="/register"
              className="ms-2"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

      {/* RIGHT SIDE */}

<div className="col-md-7 p-0">

  {/* Image */}

  <div style={{ height: "70vh" }}>

    <img
      src={foodImage}
      alt="Food Donation"
      className="w-100 h-100"
      style={{
        objectFit: "cover"
      }}
    />

  </div>

  {/* Bottom Black Section */}

  <div
    className="bg-black text-white d-flex flex-column justify-content-center"
    style={{
      height: "30vh",
      padding: "50px"
    }}
  >

    <h1 className="fw-bold mb-3">

      You don't need a reason to feed someone

    </h1>

    <p className="fs-5">

      Every small effort can make
      a big difference.
      Join Annasetu and help
      reduce food waste.

    </p>

  </div>

</div>
    </div>

  </div>
);
}

export default Login;