-- Create pizzas table
CREATE TABLE IF NOT EXISTS pizzas (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(6,2) NOT NULL,
  image_url VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  customer_email VARCHAR(100) NOT NULL,
  pizza_ids INTEGER[] NOT NULL,
  total_amount DECIMAL(8,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample pizzas
INSERT INTO pizzas (name, description, price, image_url) VALUES
  ('Margherita', 'Classic tomato sauce, fresh mozzarella, basil leaves, and olive oil', 10.99, NULL),
  ('Pepperoni', 'Tomato sauce, mozzarella cheese, and spicy pepperoni slices', 12.99, NULL),
  ('Vegetarian', 'Tomato sauce, mozzarella, bell peppers, onions, mushrooms, olives, and tomatoes', 11.99, NULL),
  ('BBQ Chicken', 'BBQ sauce, mozzarella, grilled chicken, red onions, and cilantro', 13.99, NULL),
  ('Hawaiian', 'Tomato sauce, mozzarella, ham, and pineapple chunks', 11.99, NULL),
  ('Meat Lovers', 'Tomato sauce, mozzarella, pepperoni, sausage, bacon, and ham', 14.99, NULL)
ON CONFLICT DO NOTHING;
