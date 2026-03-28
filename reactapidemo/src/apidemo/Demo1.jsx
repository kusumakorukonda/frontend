import React, { useEffect, useState } from "react";

export default function Demo1() {

  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  const fetchData = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((result) => {
        setData(result);
      })
      .catch((error) => {
        setError(error.message);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h3><u>Fetch API Demo using then catch</u></h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data.length === 0 && !error && (
        <p style={{ color: "green" }}>No data found</p>
      )}

      {data.length > 0 && (
        <table border="1">
          <thead>
            <tr>
              <th>ID</th>
              <th>NAME</th>
              <th>EMAIL</th>
              <th>CITY</th>
              <th>COMPANY NAME</th>
            </tr>
          </thead>

          <tbody>
            {data.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address.city}</td>
                <td>{user.company.name}</td>
              </tr>
            ))}
          </tbody>
        </table>

      )}
      <hr color="black"/>
    </div>
  );
}