import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa"; // Icons for edit and delete

function City() {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    cityname: "",
    cityposter: "",
  });

  const fetchCities = () => {
    axios
      .get("http://127.0.0.1:8000/api/city/list/")
      .then((res) => {
        setCities(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cities:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCities();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this city?")) {
      axios
        .delete(`http://127.0.0.1:8000/api/city/deletecity/${id}/`)
        .then((res) => {
          alert(res.data.message);
          fetchCities();
        })
        .catch((err) => console.error(err));
    }
  };

  const handleEdit = (city) => {
    setEditId(city.id);
    setFormData({
      cityname: city.cityname,
      cityposter: city.cityposter,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    axios
      .put(`http://127.0.0.1:8000/api/city/updatecity/${editId}/`, formData)
      .then((res) => {
        alert(res.data.message);
        setEditId(null);
        setFormData({ cityname: "", cityposter: "" });
        fetchCities();
      })
      .catch((err) => console.error(err));
  };

  const handleBook = (city) => {
    alert(`You have chosen to book city: "${city.cityname}"`);
  };

  if (loading) {
    return <p className="text-center mt-4 text-gray-600">Loading cities...</p>;
  }

  return (
    <div className="max-w-7xl mx-auto mt-8 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">
        Explore Cities
      </h1>

      {/* Update Form */}
      {editId && (
        <div className="mb-8 p-6 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-blue-700">Update City</h2>
          <form onSubmit={handleUpdate} className="space-y-4">
            <input
              type="text"
              placeholder="City Name"
              value={formData.cityname}
              onChange={(e) =>
                setFormData({ ...formData, cityname: e.target.value })
              }
              className="w-full p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              placeholder="Poster URL"
              value={formData.cityposter}
              onChange={(e) =>
                setFormData({ ...formData, cityposter: e.target.value })
              }
              className="w-full p-3 border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Update City
            </button>
          </form>
        </div>
      )}

      {/* City Cards */}
      {cities.length === 0 ? (
        <p className="text-center text-gray-500 mt-4">No cities found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cities.map((city) => (
            <div
              key={city.id}
              className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
            >
              {/* Edit & Delete Icons */}
              <div className="absolute top-3 right-3 flex space-x-2 z-10">
                <button
                  onClick={() => handleEdit(city)}
                  className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition"
                  title="Edit City"
                >
                  <FaEdit />
                </button>
                <button
                  onClick={() => handleDelete(city.id)}
                  className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
                  title="Delete City"
                >
                  <FaTrash />
                </button>
              </div>

              <img
                src={city.cityposter}
                alt={city.cityname}
                className="w-full h-48 object-cover rounded-t-2xl"
              />
              <div className="p-4">
                <h2 className="text-xl font-bold text-blue-800 mb-1">
                  {city.cityname}
                </h2>
                <p className="text-gray-600 mb-4">
                  Total Properties: {city.total_properties}
                </p>

                {/* Book Button */}
                <button
                  onClick={() => handleBook(city)}
                  className="w-full bg-blue-800 text-white py-2 rounded-lg hover:bg-cyan-600 transition"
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

export default City;
