import React, { useState, useEffect } from "react";
import { salesAPI } from "../services/api";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import "./Dashboard.css";

const Dashboard = () => {
  const [restaurantId, setRestaurantId] = useState("");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchSummary = async () => {
    if (!restaurantId.trim()) {
      setError("Please enter a restaurant ID");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const data = await salesAPI.getSummary(restaurantId.trim());
      setSummary(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch summary. Please check the restaurant ID.");
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchSummary();
  };

  // Format chart data
  const chartData = summary?.topItems?.map((item) => ({
    name: item.item_name,
    quantity: item.qty,
  })) || [];

  return (
    <div className="dashboard-container">
      <h2>Sales Dashboard</h2>

      <form onSubmit={handleSubmit} className="dashboard-form">
        <div className="form-group">
          <label htmlFor="restaurant-id-input">Restaurant ID</label>
          <div className="input-group">
            <input
              type="text"
              id="restaurant-id-input"
              value={restaurantId}
              onChange={(e) => setRestaurantId(e.target.value)}
              placeholder="Enter restaurant UUID"
              className="restaurant-input"
            />
            <button type="submit" disabled={loading} className="fetch-btn">
              {loading ? "Loading..." : "Fetch Summary"}
            </button>
          </div>
        </div>
      </form>

      {error && <div className="message error">{error}</div>}

      {summary && (
        <div className="summary-container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Items Sold</h3>
              <p className="stat-value">{summary.totalItems || 0}</p>
            </div>

            <div className="stat-card">
              <h3>Days Tracked</h3>
              <p className="stat-value">{summary.daysTracked || 0}</p>
            </div>
          </div>

          <div className="top-items-section">
            <h3>Top 3 Selling Items</h3>
            {summary.topItems && summary.topItems.length > 0 ? (
              <>
                <div className="items-list">
                  {summary.topItems.map((item, index) => (
                    <div key={index} className="item-row">
                      <span className="item-rank">#{index + 1}</span>
                      <span className="item-name">{item.item_name}</span>
                      <span className="item-quantity">{item.qty} sold</span>
                    </div>
                  ))}
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="quantity" fill="#4CAF50" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            ) : (
              <p className="no-data">No sales data available</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

