import React, { useState } from "react";
import { restaurantAPI } from "../services/api";
import "./CreateRestaurant.css";

const CreateRestaurant = ({ onRestaurantCreated }) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdRestaurant, setCreatedRestaurant] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const data = await restaurantAPI.create(name);
      setMessage("Restaurant created successfully!");
      setCreatedRestaurant(data);
      setName("");
      if (onRestaurantCreated) {
        onRestaurantCreated(data);
      }
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to create restaurant. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-restaurant-container">
      <h3>Create Restaurant</h3>
      <form onSubmit={handleSubmit} className="restaurant-form">
        <div className="form-group">
          <label htmlFor="restaurant-name">Restaurant Name *</label>
          <input
            type="text"
            id="restaurant-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Enter restaurant name"
          />
        </div>

        {message && <div className="message success">{message}</div>}
        {error && <div className="message error">{error}</div>}

        {createdRestaurant && (
          <div className="restaurant-info">
            <p><strong>Restaurant ID:</strong></p>
            <p className="restaurant-id">{createdRestaurant.id}</p>
            <p className="info-text">Copy this ID to use when adding sales</p>
          </div>
        )}

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? "Creating..." : "Create Restaurant"}
        </button>
      </form>
    </div>
  );
};

export default CreateRestaurant;

