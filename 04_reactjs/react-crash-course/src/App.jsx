import React, { useState, useEffect } from "react";
import Login from "./components/Login";

function App() {
  const [cars, setCars] = useState([]);
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (token) {
      fetch("/api/v1/cars", {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then((res) => res.json())
        .then((data) => setCars(data))
        .catch((err) => console.log(err));
    }
  }, [token]);

  if (!token) {
    return <Login onLogin={setToken} />;
  }

  return (
    <div>
      <h1>Welcome to my Car Store</h1>
      <ul>
        {cars.map((car) => (
          <li key={car.id}>
            {car.make} {car.model} - ${car.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;