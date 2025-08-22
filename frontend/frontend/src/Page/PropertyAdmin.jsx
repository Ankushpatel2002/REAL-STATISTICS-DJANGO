import React, { useState, useEffect } from "react";
import axios from "axios";

function PropertyAdmin() {
  const [propertyname, setPropertyname] = useState("");
  const [propertyposter, setPropertyposter] = useState("");
  const [propertydescription, setPropertydescription] = useState("");
  const [propertyprice, setPropertyprice] = useState("");
  const [propertytype, setPropertytype] = useState("Villa");
  const [propertysize, setPropertysize] = useState(500);
  const [propertycity, setPropertycity] = useState("");
  const [cities, setCities] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch all cities for select dropdown
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/city/list/")
      .then((res) => setCities(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProperty = {
      propertyname,
      propertyposter,
      propertydescription,
      propertyprice: parseInt(propertyprice),
      propertytype,
      propertysize: parseInt(propertysize),
      propertycity, // must be city id
    };

    axios
      .post("http://127.0.0.1:8000/api/property/createproperty/", newProperty)
      .then((res) => {
        setMessage("✅ Property added successfully!");
        // reset form
        setPropertyname("");
        setPropertyposter("");
        setPropertydescription("");
        setPropertyprice("");
        setPropertytype("Villa");
        setPropertysize(500);
        setPropertycity("");
      })
      .catch((err) => {
        console.error("Error adding property:", err);
        setMessage("❌ Failed to add property.");
      });
  };

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <h1 className="text-2xl font-bold mb-4">Add New Property</h1>

      {message && <p className="mb-4 text-center font-medium text-green-600">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 p-6 bg-white shadow rounded-lg">
        <div>
          <label className="block font-medium">Property Name</label>
          <input
            type="text"
            value={propertyname}
            onChange={(e) => setPropertyname(e.target.value)}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Property Poster (URL)</label>
          <input
            type="text"
            value={propertyposter}
            onChange={(e) => setPropertyposter(e.target.value)}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea
            value={propertydescription}
            onChange={(e) => setPropertydescription(e.target.value)}
            required
            className="w-full p-2 border rounded"
          ></textarea>
        </div>

        <div>
          <label className="block font-medium">Price</label>
          <input
            type="number"
            value={propertyprice}
            onChange={(e) => setPropertyprice(e.target.value)}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Property Type</label>
          <select
            value={propertytype}
            onChange={(e) => setPropertytype(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="Villa">Villa</option>
            <option value="Aparment">Aparment</option>
            <option value="House">House</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Size (sqft)</label>
          <input
            type="number"
            value={propertysize}
            onChange={(e) => setPropertysize(e.target.value)}
            required
            className="w-full p-2 border rounded"
          />
        </div>

        <div>
          <label className="block font-medium">City</label>
          <select
            value={propertycity}
            onChange={(e) => setPropertycity(e.target.value)}
            required
            className="w-full p-2 border rounded"
          >
            <option value="">Select City</option>
            {cities.map((city) => (
              <option key={city.id} value={city.id}>
                {city.cityname}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add Property
        </button>
      </form>
    </div>
  );
}

export default PropertyAdmin;
