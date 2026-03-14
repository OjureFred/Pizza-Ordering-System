import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url?: string;
}

function App() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchPizzas();
  }, []);

  const fetchPizzas = async () => {
    try {
      const response = await axios.get<Pizza[]>('/api/pizzas');
      setPizzas(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching pizzas:', error);
      setError('Failed to fetch pizzas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🍕 Mario's Pizza Palace</h1>
      </header>
      <main className="App-main">
        {error && <div className="error-message">{error}</div>}
        {loading ? (
          <div className="loading">Loading menu..</div>
        ) : (
          <div className="pizza-grid">
            {pizzas.map((pizza) => (
              <div key={pizza.id} className="pizza-card">
                {pizza.image_url && (
                  <img src={pizza.image_url} alt={pizza.name} className="pizza-image" />
                )}
                <h2>{pizza.name}</h2>
                <p>{pizza.description}</p>
                <p>${pizza.price}</p>
                <button className="order-button">Order Now</button>
              </div>
            ))}
          </div>
        )}
      </main>

    </div>
  );
}

export default App;
