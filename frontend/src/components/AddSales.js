import React, { useState } from "react";
import { salesAPI } from "../services/api";
import CreateRestaurant from "./CreateRestaurant";
import "./AddSales.css";

const AddSales = () => {
  const [formData, setFormData] = useState({
    restaurant_id: "",
    date: new Date().toISOString().split("T")[0],
    item_name: "",
    quantity_sold: "",
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "quantity_sold" ? parseInt(value) || "" : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      await salesAPI.add(formData);
      setMessage("Sale added successfully!");
      setFormData({
        restaurant_id: formData.restaurant_id,
        date: new Date().toISOString().split("T")[0],
        item_name: "",
        quantity_sold: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to add sale. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRestaurantCreated = (restaurant) => {
    setFormData((prev) => ({
      ...prev,
      restaurant_id: restaurant.id,
    }));
  };

  return (
    <div className="add-sales-container">
      <CreateRestaurant onRestaurantCreated={handleRestaurantCreated} />
      <h2>Add Daily Sales</h2>
      <form onSubmit={handleSubmit} className="sales-form">
        <div className="form-group">
          <label htmlFor="restaurant_id">Restaurant ID *</label>
          <input
            type="text"
            id="restaurant_id"
            name="restaurant_id"
            value={formData.restaurant_id}
            onChange={handleChange}
            required
            placeholder="Enter restaurant UUID"
          />
        </div>

        <div className="form-group">
          <label htmlFor="date">Date *</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="item_name">Item Name *</label>
          <input
            type="text"
            id="item_name"
            name="item_name"
            value={formData.item_name}
            onChange={handleChange}
            required
            placeholder="Enter item name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="quantity_sold">Quantity Sold *</label>
          <input
            type="number"
            id="quantity_sold"
            name="quantity_sold"
            value={formData.quantity_sold}
            onChange={handleChange}
            required
            min="0"
            placeholder="Enter quantity"
          />
        </div>

        {message && <div className="message success">{message}</div>}
        {error && <div className="message error">{error}</div>}

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? "Adding..." : "Add Sale"}
        </button>
      </form>
    </div>
  );
};

export default AddSales;

