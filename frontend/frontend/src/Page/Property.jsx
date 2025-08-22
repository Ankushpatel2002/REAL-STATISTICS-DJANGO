import React, { useEffect, useState } from "react";
import axios from "axios";

function Property() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    propertyname: "",
    propertyposter: "",
    propertydescription: "",
    propertyprice: "",
    propertytype: "Villa",
    propertysize: 500,
    propertycity: "",
  });
  const [cities, setCities] = useState([]);

  // Fetch properties
  const fetchProperties = () => {
    axios
      .get("http://127.0.0.1:8000/api/property/list/")
      .then((response) => {
        setProperties(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching properties:", error);
        setLoading(false);
      });
  };

  // Fetch cities for dropdown
  const fetchCities = () => {
    axios
      .get("http://127.0.0.1:8000/api/city/list/")
      .then((res) => setCities(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchProperties();
    fetchCities();
  }, []);

  // Delete property
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this property?")) {
      axios
        .delete(`http://127.0.0.1:8000/api/property/deleteproperty/${id}/`)
        .then((res) => {
          alert(res.data.message);
          fetchProperties();
        })
        .catch((err) => console.error(err));
    }
  };

  // Edit property
  const handleEdit = (property) => {
    setEditId(property.id);
    setFormData({
      propertyname: property.propertyname,
      propertyposter: property.propertyposter,
      propertydescription: property.propertydescription,
      propertyprice: property.propertyprice,
      propertytype: property.propertytype,
      propertysize: property.propertysize,
      propertycity: property.propertycity ? property.propertycity.id : "",
    });
  };

  // Handle form submit for update
  const handleUpdate = (e) => {
    e.preventDefault();
    axios
      .put(
        `http://127.0.0.1:8000/api/property/updateproperty/${editId}/`,
        formData
      )
      .then((res) => {
        alert(res.data.message);
        setEditId(null);
        fetchProperties();
      })
      .catch((err) => console.error(err));
  };

  // Handle booking
  const handleBook = (property) => {
    alert(`You have booked "${property.propertyname}" successfully!`);
    // Yaha API call bhi add kar sakte ho agar backend booking manage kar raha hai
  };

  if (loading) {
    return <p className="text-center mt-4">Loading properties...</p>;
  }

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <h1 className="text-2xl font-bold mb-4">Property List</h1>

      {/* Update Form */}
      {editId && (
        <div className="mb-6 p-6 bg-gray-100 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Update Property</h2>
          <form onSubmit={handleUpdate} className="space-y-4">
            <input
              type="text"
              placeholder="Property Name"
              value={formData.propertyname}
              onChange={(e) =>
                setFormData({ ...formData, propertyname: e.target.value })
              }
              className="w-full p-2 border rounded"
            />
            <input
              type="text"
              placeholder="Poster URL"
              value={formData.propertyposter}
              onChange={(e) =>
                setFormData({ ...formData, propertyposter: e.target.value })
              }
              className="w-full p-2 border rounded"
            />
            <textarea
              placeholder="Description"
              value={formData.propertydescription}
              onChange={(e) =>
                setFormData({ ...formData, propertydescription: e.target.value })
              }
              className="w-full p-2 border rounded"
            ></textarea>
            <input
              type="number"
              placeholder="Price"
              value={formData.propertyprice}
              onChange={(e) =>
                setFormData({ ...formData, propertyprice: e.target.value })
              }
              className="w-full p-2 border rounded"
            />
            <select
              value={formData.propertytype}
              onChange={(e) =>
                setFormData({ ...formData, propertytype: e.target.value })
              }
              className="w-full p-2 border rounded"
            >
              <option value="Villa">Villa</option>
              <option value="Aparment">Aparment</option>
              <option value="House">House</option>
            </select>
            <input
              type="number"
              placeholder="Size (sqft)"
              value={formData.propertysize}
              onChange={(e) =>
                setFormData({ ...formData, propertysize: e.target.value })
              }
              className="w-full p-2 border rounded"
            />
            <select
              value={formData.propertycity}
              onChange={(e) =>
                setFormData({ ...formData, propertycity: e.target.value })
              }
              className="w-full p-2 border rounded"
            >
              <option value="">Select City</option>
              {cities.map((city) => (
                <option key={city.id} value={city.id}>
                  {city.cityname}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
            >
              Update Property
            </button>
          </form>
        </div>
      )}

      {/* Property Cards */}
      {properties.length === 0 ? (
        <p>No properties found.</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {properties.map((property) => (
            <div key={property.id} className="p-4 bg-white shadow rounded-lg">
              <img
                src={property.propertyposter}
                alt={property.propertyname}
                className="w-full h-40 object-cover rounded-md mb-2"
              />
              <h2 className="text-lg font-semibold">{property.propertyname}</h2>
              <p className="text-gray-600">{property.propertydescription}</p>
              <p className="text-gray-800 font-bold">
                Price: ₹{property.propertyprice}
              </p>
              <p className="text-gray-500">Type: {property.propertytype}</p>
              <p className="text-gray-500">Size: {property.propertysize} sqft</p>
              {property.propertycity && (
                <p className="text-blue-600 font-medium">
                  City: {property.propertycity.cityname}
                </p>
              )}

              {/* Action Buttons */}
              <div className="mt-4 flex space-x-2">
                <button
                  onClick={() => handleEdit(property)}
                  className="flex-1 bg-blue-500 text-white py-1 rounded hover:bg-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(property.id)}
                  className="flex-1 bg-blue-700 text-white py-1 rounded hover:bg-blue-800"
                >
                  Delete
                </button>
                <button
                  onClick={() => handleBook(property)}
                  className="flex-1 bg-cyan-500 text-white py-1 rounded hover:bg-cyan-600"
                >
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Property;
