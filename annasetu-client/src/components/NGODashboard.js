import { useEffect, useState } from "react";

import axios from "axios";

import Sidebar from "./Sidebar";

function NGODashboard() {

  const [foods, setFoods] = useState([]);

  const [search, setSearch] = useState("");

  // Fetch Foods

  const fetchFoods = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/foods"
      );

      setFoods(response.data);

    } catch(error) {

      console.log(error);
    }
  };

  // Auto Refresh

  useEffect(() => {

    fetchFoods();

    const interval = setInterval(() => {

      fetchFoods();

    }, 3000);

    return () => clearInterval(interval);

  }, []);

  // Freeze Food

  const freezeFood = async (food) => {

    try {

      const updatedFood = {

        ...food,

        status: "Frozen"
      };

      await axios.put(

        `http://localhost:8080/food/${food.id}`,

        updatedFood
      );

      fetchFoods();

    } catch(error) {

      console.log(error);
    }
  };

  // Collect Food
  const collectFood = async (food) => {

  const neededQuantity = prompt(
    "Enter quantity needed:"
  );

  if (!neededQuantity) {

    return;
  }

  const remainingQuantity =

    food.quantity - neededQuantity;

  let updatedStatus = "Available";

  if (remainingQuantity <= 0) {

    updatedStatus = "Collected";
  }

  try {

    const updatedFood = {

      ...food,

      quantity:
        remainingQuantity > 0
        ? remainingQuantity
        : 0,

      status: updatedStatus
    };

    await axios.put(

      `http://localhost:8080/food/${food.id}`,

      updatedFood
    );

    alert("Food Collected Successfully");

    fetchFoods();

  } catch(error) {

    console.log(error);
  }
};
  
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

  return (

    <div className="d-flex bg-light">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex-grow-1 p-4">

        {/* Top Navbar */}

        <div
          className="bg-white shadow-sm rounded p-3 mb-4 d-flex justify-content-between align-items-center"
        >

          <h3 className="fw-bold mb-0">

            NGO Dashboard

          </h3>

          <h5>

            Welcome 👋

          </h5>

        </div>

        {/* Cards */}

        <div className="row g-4 mb-4">

          <div className="col-md-3">

            <div className="card border-0 shadow-sm text-center p-4">

              <h5>Total Foods</h5>

              <h2>{totalFoods}</h2>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card border-0 shadow-sm text-center p-4">

              <h5>Available</h5>

              <h2>{availableFoods}</h2>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card border-0 shadow-sm text-center p-4">

              <h5>Frozen</h5>

              <h2>{frozenFoods}</h2>

            </div>

          </div>

          <div className="col-md-3">

            <div className="card border-0 shadow-sm text-center p-4">

              <h5>Collected</h5>

              <h2>{collectedFoods}</h2>

            </div>

          </div>

        </div>

        {/* Search */}

        <input
          type="text"
          placeholder="Search by Location"
          className="form-control mb-4"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* Table */}

        <div className="card border-0 shadow-sm p-4">

          <table className="table table-hover align-middle">

            <thead className="table-dark">

              <tr>

                <th>Donor Name</th>
                <th>Contact</th>
                <th>Food</th>
                <th>Quantity</th>
                <th>Location</th>
                <th>Status</th>
                <th>Action</th>
                <th>Navigation</th>

              </tr>

            </thead>

            <tbody>

              {
                foods

                  .filter((food) =>

                    food.location
                      .toLowerCase()
                      .includes(search.toLowerCase())
                  )

                  .map((food) => (

                    <tr key={food.id}>

                      <td>{food.donorName}</td>

                      <td>{food.contactNumber}</td>

                      <td>{food.foodName}</td>

                      <td>{food.quantity}</td>

                      <td>{food.location}</td>

                      <td>

                        {
                          food.status === "Available"
                          &&

                          <span className="badge bg-success">

                            Available

                          </span>
                        }

                        {
                          food.status === "Frozen"
                          &&

                          <span className="badge bg-warning text-dark">

                            Frozen

                          </span>
                        }

                        {
                          food.status === "Collected"
                          &&

                          <span className="badge bg-secondary">

                            Collected

                          </span>
                        }

                      </td>

                      {/* Actions */}

                      <td>

                        {
                          food.status === "Available"
                          &&

                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() =>
                              freezeFood(food)
                            }
                          >

                            Freeze

                          </button>
                        }

                        {
                          food.status === "Frozen"
                          &&

                          <button
                            className="btn btn-success btn-sm"
                            onClick={() =>
                              collectFood(food)
                            }
                          >

                            Collect

                          </button>
                        }

                      </td>

                      {/* Navigation */}

                      <td>

                        {
                          food.latitude
                          &&
                          food.longitude
                          &&
                          <a
  href={`https://www.google.com/maps/dir/?api=1&destination=${food.latitude},${food.longitude}`}
  target="_blank"
  rel="noreferrer"
  className="btn btn-primary btn-sm"
>

  Open Map

</a>
                        }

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

export default NGODashboard;