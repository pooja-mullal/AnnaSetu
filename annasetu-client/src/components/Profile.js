import { useEffect, useState } from "react";

import axios from "axios";

import Sidebar from "./Sidebar";

function Profile() {

  const [user, setUser] = useState({

    username: "",
    email: "",
    role: "",
    phone: "",
    address: "",
    bio: "",
    profileImage: ""
  });

  // Token

  const token = localStorage.getItem("token");

  // Axios Config

  const config = {

    headers: {

      Authorization: `Bearer ${token}`
    }
  };

  // Get Profile

  const getProfile = async () => {

    try {

      const response = await axios.get(

        "http://localhost:8080/profile",

        config
      );

      setUser(response.data);

    } catch(error) {

      console.log(error);

      alert("Failed to load profile");
    }
  };

  // Update Profile

  const updateProfile = async () => {

    try {

      const response = await axios.put(

        "http://localhost:8080/profile",

        user,

        config
      );

      setUser(response.data);

      alert("Profile updated successfully");

    } catch(error) {

      console.log(error);

      alert("Profile update failed");
    }
  };

  // Handle Input Change

  const handleChange = (e) => {

    setUser({

      ...user,

      [e.target.name]: e.target.value
    });
  };

  // Handle Image Upload

  const handleImageUpload = (e) => {

    const file = e.target.files[0];

    if(file) {

      const reader = new FileReader();

      reader.onloadend = () => {

        setUser({

          ...user,

          profileImage: reader.result
        });
      };

      reader.readAsDataURL(file);
    }
  };

  // Load Profile

  useEffect(() => {

    getProfile();

  }, []);

  return (

    <div className="d-flex bg-light">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex-grow-1 p-5">

        <div className="card shadow border-0 p-5">

          {/* PROFILE HEADER */}

          <div className="text-center mb-5">

            {/* Profile Image */}

            <img
              src={
                user.profileImage ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }

              alt="Profile"

              style={{

                width: "160px",

                height: "160px",

                borderRadius: "50%",

                objectFit: "cover",

                border: "4px solid #36d1dc"
              }}
            />

            {/* Hidden Input */}

            <input
              type="file"
              id="profilePhotoInput"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleImageUpload}
            />

            {/* Edit/Add Photo Button */}

            <div className="mt-3">

              <button
                className="btn btn-outline-primary"

                onClick={() =>

                  document
                    .getElementById(
                      "profilePhotoInput"
                    )
                    .click()
                }
              >

                {
                  user.profileImage

                  ?

                  "Edit Profile Photo"

                  :

                  "Add Profile Photo"
                }

              </button>

            </div>

            {/* Username */}

            <h1 className="fw-bold mt-4">

              {user.username || "User"}

            </h1>

            {/* Role */}

            <span className="badge bg-primary fs-5">

              {user.role || "Role"}

            </span>

          </div>

          {/* FORM */}

          <div className="row">

            {/* Username */}

            <div className="col-md-6 mb-4">

              <label className="form-label">

                Username

              </label>

              <input
                type="text"
                name="username"
                className="form-control"
                value={user.username || ""}
                onChange={handleChange}
              />

            </div>

            {/* Email */}

            <div className="col-md-6 mb-4">

              <label className="form-label">

                Email

              </label>

              <input
                type="email"
                className="form-control"
                value={user.email || ""}
                disabled
              />

            </div>

            {/* Phone */}

            <div className="col-md-6 mb-4">

              <label className="form-label">

                Contact Number

              </label>

              <input
                type="text"
                name="phone"
                className="form-control"
                value={user.phone || ""}
                onChange={handleChange}
              />

            </div>

            {/* Address */}

            <div className="col-md-6 mb-4">

              <label className="form-label">

                Address

              </label>

              <input
                type="text"
                name="address"
                className="form-control"
                value={user.address || ""}
                onChange={handleChange}
              />

            </div>

            {/* Bio */}

            <div className="col-12 mb-4">

              <label className="form-label">

                Bio

              </label>

              <textarea
                name="bio"
                rows="5"
                className="form-control"
                value={user.bio || ""}
                onChange={handleChange}
              />

            </div>

          </div>

          {/* Save Button */}

          <button
            className="btn btn-success w-100 py-2"
            onClick={updateProfile}
          >

            Save Profile

          </button>

        </div>

      </div>

    </div>
  );
}

export default Profile;