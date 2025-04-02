import { useState } from "react";
import axios from "axios";
import "./App.css"; // Assuming your CSS is in App.css

function App() {
  const [userData, setUserData] = useState([]);

  const fetchData = async () => {
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    const response = await axios.get(
      `https://swapi.dev/api/people/${randomNumber}`
    );
    const newUser = {
      id: randomNumber,
      name: response.data.name,
    };
    setUserData((prev) => [...prev, newUser]);
  };

  const deleteUser = (id) => {
    setUserData((prev) => prev.filter((user) => user.id !== id));
  };

  return (
    <>
      <button onClick={() => fetchData()}>Add User</button>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {userData.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>
                <button onClick={() => deleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;
