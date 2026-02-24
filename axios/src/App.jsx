import axios from "axios";
import { useState } from "react";
import useUsers from "./hooks/useUsers";
import { Toaster } from "react-hot-toast";

export default function App() {
  const { users, isLoading } = useUsers();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/add-user",
        { name, email }
      );
      alert("User Added!");
      console.log(res.data);
    } catch (err) {
      console.log(err);
      alert("Error");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <Toaster position="top-right" reverseOrder={false} />

      <h1>Axios Instance Demo</h1>

      <div>
        <h2>Add User</h2>

        <input
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleSubmit}>
          Submit
        </button>
      </div>

      <hr style={{ margin: "20px 0" }} />

      <h3>User List:</h3>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
