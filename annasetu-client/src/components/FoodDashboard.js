import { useEffect, useState } from "react";

import axios from "axios";

function FoodDashboard() {

  // JWT Token

  const token = localStorage.getItem("token");

  // Axios Config

  const config = {

    headers: {

      Authorization: `Bearer ${token}`
    }
  };

  // Form State

  const [food, setFood] = useState({

    donorName: "",

    foodName: "",

    quantity: "",

    location: "",

    contactNumber: "",

    type: "",

    latitude: "",

    longitude: "",

    status: "Available"
  });

  // Food List

  const [foods, setFoods] = useState([]);

  // Edit State

  const [editId, setEditId] = useState(null);

  // Dashboard Counts

  const totalFoods = foods.length;

  const availableFoods = foods.filter(

    food => food.status === "Available"

  ).length;

  const frozenFoods = foods.filter(

    food => food.status === "Frozen"

  ).length;

  const collectedFoods = foods.filter(

    food => food.status === "Collected"

  ).length;

  // Handle Input Change

  const handleChange = (e) => {

    setFood({

      ...food,

      [e.target.name]: e.target.value
    });
  };

  // Get Current Location

  const getCurrentLocation = () => {

    navigator.geolocation.getCurrentPosition(

      (position) => {

        setFood({

          ...food,

          latitude: position.coords.latitude,

          longitude: position.coords.longitude
        });

        console.log(position.coords.latitude);

        console.log(position.coords.longitude);

        alert("Location Captured ✅");
      },

      (error) => {

        console.log(error);

        alert("Location Access Denied");
      }
    );
  };

  // Add Food

  const addFood = async () => {

    try {

      await axios.post(

        "http://localhost:8080/addFood",

        food,

        config
      );

      alert("Food Added Successfully");

      getFoods();

      setFood({

        donorName: "",

        foodName: "",

        quantity: "",

        location: "",

        contactNumber: "",

        type: "",

        latitude: "",

        longitude: "",

        status: "Available"
      });

    } catch(error) {

      console.log(error);
    }
  };

  // Get Foods

  const getFoods = async () => {

    try {

      const response = await axios.get(

        "http://localhost:8080/myfoods",

        config
      );

      setFoods(response.data);

    } catch(error) {

      console.log(error);
    }
  };

  // Delete Food

  const deleteFood = async (id) => {

    try {

      await axios.delete(

        `http://localhost:8080/food/${id}`,

        config
      );

      alert("Food Deleted Successfully");

      getFoods();

    } catch(error) {

      console.log(error);
    }
  };

  // Edit Food

  const editFood = (food) => {

    setFood(food);

    setEditId(food.id);
  };

  // Update Food

  const updateFood = async () => {

    try {

      await axios.put(

        `http://localhost:8080/food/${editId}`,

        food,

        config
      );

      alert("Food Updated Successfully");

      getFoods();

      setFood({

        donorName: "",

        foodName: "",

        quantity: "",

        location: "",

        contactNumber: "",

        type: "",

        latitude: "",

        longitude: "",

        status: "Available"
      });

      setEditId(null);

    } catch(error) {

      console.log(error);
    }
  };

  // Logout

  const logout = () => {

    localStorage.removeItem("token");

    window.location.reload();
  };

  // Load Foods

  useEffect(() => {

    getFoods();

  }, []);

  return (

    <div>

      {/* Navbar */}

      <nav className="navbar navbar-dark bg-dark navbar-expand-lg">

        <div className="container">

          <div className="d-flex justify-content-between w-100">

            <a className="navbar-brand" href="/">

              Annasetu

            </a>

            <button
              className="btn btn-danger"
              onClick={logout}
            >

              Logout

            </button>

          </div>

        </div>

      </nav>

      {/* Main Container */}

      <div className="container mt-5">

        {/* Dashboard Cards */}

        <div className="row mb-4 g-3">

          <div className="col-md-3">

            <div className="card text-center shadow p-3 h-100">

              <h5>Total Foods</h5>

              <h2>{totalFoods}</h2>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card text-center shadow p-3 h-100">

              <h5>Available</h5>

              <h2>{availableFoods}</h2>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card text-center shadow p-3 h-100">

              <h5>Frozen</h5>

              <h2>{frozenFoods}</h2>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card text-center shadow p-3 h-100">

              <h5>Collected</h5>

              <h2>{collectedFoods}</h2>

            </div>

          </div>

        </div>

        {/* Add Food Form */}

        <div className="card p-4 shadow">

          <h2 className="mb-4">

            Add Food Donation

          </h2>

          <input
            type="text"
            name="donorName"
            placeholder="Restaurant / Individual Name"
            className="form-control mb-3"
            value={food.donorName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="foodName"
            placeholder="Food Name"
            className="form-control mb-3"
            value={food.foodName}
            onChange={handleChange}
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            className="form-control mb-3"
            value={food.quantity}
            onChange={handleChange}
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            className="form-control mb-3"
            value={food.location}
            onChange={handleChange}
          />

          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            className="form-control mb-3"
            value={food.contactNumber}
            onChange={handleChange}
          />

          <input
            type="text"
            name="type"
            placeholder="Restaurant / Individual"
            className="form-control mb-3"
            value={food.type}
            onChange={handleChange}
          />

          {/* Location Button */}

          <button
            type="button"
            className="btn btn-primary mb-3 w-100"
            onClick={getCurrentLocation}
          >

            📍 Use Current Location

          </button>

          {/* Add / Update Button */}

          <button
            className="btn btn-success w-100"
            onClick={editId ? updateFood : addFood}
          >

            {
              editId
              ? "Update Food"
              : "Add Food"
            }

          </button>

        </div>

        {/* Food Table */}

        <div
          id="available-foods"
          className="card p-4 shadow mt-5"
        >

          <h2 className="mb-4">

            Available Food Donations

          </h2>

          <table className="table table-hover align-middle">

            <thead className="table-dark">

              <tr>

                <th>ID</th>
                <th>Food Name</th>
                <th>Quantity</th>
                <th>Location</th>
                <th>Contact</th>
                <th>Type</th>
                <th>Status</th>
                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              {
                foods.map((food) => (

                  <tr key={food.id}>

                    <td>{food.id}</td>

                    <td>{food.foodName}</td>

                    <td>{food.quantity}</td>

                    <td>{food.location}</td>

                    <td>{food.contactNumber}</td>

                    <td>{food.type}</td>

                    <td>{food.status}</td>

                    <td>

                      <button
                        className="btn btn-primary btn-sm me-2"
                        onClick={() =>
                          editFood(food)
                        }
                      >

                        Edit

                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteFood(food.id)
                        }
                      >

                        Delete

                      </button>

                    </td>

                  </tr>
                ))
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default FoodDashboard;