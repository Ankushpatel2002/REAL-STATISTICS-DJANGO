import React, { useState } from "react";
import axios from "axios";

function CityAdmin() {
  const [cityname, setCityname] = useState("");
  const [cityposter, setCityposter] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCity = {
      cityname: cityname,
      cityposter: cityposter,
      total_properties: 0, // default value
    };

    axios
      .post("http://127.0.0.1:8000/api/city/createcity/", newCity)
      .then((response) => {
        setMessage("✅ City added successfully!");
        setCityname("");
        setCityposter("");
      })
      .catch((error) => {
        console.error("Error adding city:", error);
        setMessage("❌ Failed to add city.");
      });
  };

  return (
    <div className="max-w-lg mx-auto mt-6 p-6 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Add New City</h1>
      
      {message && (
        <p className="mb-4 text-center font-medium text-green-600">{message}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* City Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            City Name
          </label>
          <input
            type="text"
            value={cityname}
            onChange={(e) => setCityname(e.target.value)}
            required
            className="mt-1 block w-full p-2 border rounded-md focus:ring focus:ring-blue-300"
          />
        </div>

        {/* City Poster URL */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            City Poster (Image URL)
          </label>
          <input
            type="text"
            value={cityposter}
            onChange={(e) => setCityposter(e.target.value)}
            required
            className="mt-1 block w-full p-2 border rounded-md focus:ring focus:ring-blue-300"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
        >
          Add City
        </button>
      </form>
    </div>
  );
}

export default CityAdmin;
