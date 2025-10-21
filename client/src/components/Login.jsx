import React, { useState, useEffect } from "react";
import axios from "axios";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [users, setUsers] = useState([]);

  // Fetch users from backend
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/users");
      if (Array.isArray(res.data)) {
        setUsers(res.data); // <-- ensure data is array
      } else {
        console.error("Data is not array:", res.data);
      }
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle login form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!userName || !email || !password) {
      alert("Please fill all fields");
      return;
    }
    try {
      await axios.post("http://localhost:5000/login", {
        userName,
        email,
        password,
      });
      // Clear form
      setUserName("");
      setEmail("");
      setPassword("");
      fetchUsers(); // Refresh users after login
    } catch (err) {
      console.error(err);
      alert("Login failed!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          style={{ display: "block", margin: "10px 0", fontSize: "18px" }}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", margin: "10px 0", fontSize: "18px" }}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", margin: "10px 0", fontSize: "18px" }}
        />
        <button type="submit" style={{ fontSize: "18px" }}>
          Submit
        </button>
      </form>

      <h3 style={{ marginTop: "30px" }}>All Users</h3>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u, idx) => (
              <tr key={u._id}>
                <td>{idx + 1}</td>
                <td>{u.userName}</td>
                <td>{u.email}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3" style={{ textAlign: "center" }}>
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Login;
