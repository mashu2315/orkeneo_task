-- Create database
CREATE DATABASE IF NOT EXISTS orkeneo;
USE orkeneo;

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create daily_sales table
CREATE TABLE IF NOT EXISTS daily_sales (
  id VARCHAR(36) PRIMARY KEY,
  restaurant_id VARCHAR(36) NOT NULL,
  date DATE NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  quantity_sold INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE,
  INDEX idx_restaurant_date (restaurant_id, date),
  INDEX idx_item_name (item_name)
);