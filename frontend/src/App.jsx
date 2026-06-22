import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [token, setToken] = useState(
    localStorage.getItem("token")
  );

  const [role, setRole] = useState(
    localStorage.getItem("role")
  );

  const [profile, setProfile] = useState(null);
  const [users, setUsers] = useState([]);

  const API = axios.create({
    baseURL: "http://localhost:5000/api",
  });

  const login = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      const accessToken = res.data.accessToken;
      const userRole = res.data.user.role;

      localStorage.setItem("token", accessToken);
      localStorage.setItem("role", userRole);

      setToken(accessToken);
      setRole(userRole);

      alert("Login Successful");

      await getProfile(accessToken);
    } catch (error) {
      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  const logout = () => {
    localStorage.clear();

    setToken(null);
    setRole(null);
    setProfile(null);
    setUsers([]);

    setEmail("");
    setPassword("");

    alert("Logged Out Successfully");
  };

  const getProfile = async (
    currentToken = token
  ) => {
    try {
      const res = await API.get("/users/me", {
        headers: {
          Authorization: `Bearer ${currentToken}`,
        },
      });

      console.log("PROFILE:", res.data);

      setProfile(res.data);
    } catch (error) {
      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
          "Failed to load profile"
      );
    }
  };

  const getUsers = async () => {
    try {
      const res = await API.get("/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsers(res.data.users);
    } catch (error) {
      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
          "Admin access required"
      );
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>RBAC Dashboard</h1>

        {!token ? (
          <>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <button
              className="login-btn"
              onClick={login}
            >
              Login
            </button>
          </>
        ) : (
          <>
            <div className="top-bar">
              <h3>Logged in as: {role}</h3>

              <button
                className="logout-btn"
                onClick={logout}
              >
                Logout
              </button>
            </div>

            <div className="button-group">
              <button
                className="profile-btn"
                onClick={getProfile}
              >
                My Profile
              </button>

              {role === "admin" && (
                <button
                  className="users-btn"
                  onClick={getUsers}
                >
                  All Users
                </button>
              )}
            </div>

            {profile && (
              <div className="info-card">
                <h2>Profile</h2>

                <p>
                  <strong>Name:</strong>{" "}
                  {profile.username}
                </p>

                <p>
                  <strong>Email:</strong>{" "}
                  {profile.email}
                </p>

                <p>
                  <strong>Role:</strong>{" "}
                  <span
                    className={`role-badge ${
                      profile.role === "admin"
                        ? "admin"
                        : "user"
                    }`}
                  >
                    {profile.role}
                  </span>
                </p>
              </div>
            )}

            {users.length > 0 && (
              <div className="users-section">
                <h2>All Users</h2>

                {users.map((user) => (
                  <div
                    className="user-card"
                    key={user._id}
                  >
                    <h4>{user.username}</h4>

                    <p>{user.email}</p>

                    <span
                      className={`role-badge ${
                        user.role === "admin"
                          ? "admin"
                          : "user"
                      }`}
                    >
                      {user.role}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;