import React, { useEffect, useState } from "react";
import "./index.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }

        const data = await response.json();

        // Display first 5 users only
        setUsers(data.slice(0, 5));
      } catch (err) {
        setError("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return <h1 className="loading">Loading users...</h1>;
  }

  if (error) {
    return <h1 className="error">{error}</h1>;
  }

  return (
    <div className="container">
      <h1 className="title">SIMPLE USER DIRECTORY</h1>

      <h2 className="student-name">Christian Jay C. Endozo</h2>

      <h2 className="section">BSIT-2A</h2>

      {users.map((user) => (
        <div className="card" key={user.id}>
          <ul>
            <li>
              Name: {user.name}
            </li>

            <li>
              Email: {user.email}
            </li>

            <li>
              Company: {user.company.name}
            </li>
          </ul>
        </div>
      ))}
    </div>
  );
}

export default App;