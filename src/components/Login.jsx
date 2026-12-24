
import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [emailId, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setError("");

      const response = await axios.post(
        BASE_URL + "login",
        { emailId, password },
        { withCredentials: true }
      );

      const loggedInUser = response.data.data || response.data;

      dispatch(addUser(loggedInUser));
      navigate("/feed");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password"
      );

      console.error("Login failed:", err);
    }
  };

  const handleSignUp = async () => {
    try {
      setError("");

      const response = await axios.post(
        BASE_URL + "signup",
        {
          firstName,
          lastName,
          emailId,
          password,
        },
        { withCredentials: true }
      );

      const newUser = response.data.data || response.data;

      dispatch(addUser(newUser));
      navigate("/profile");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Signup failed"
      );

      console.error("Signup failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-base-300 flex items-center justify-center">
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">

          <h2 className="card-title justify-center text-2xl">
            {isLoginForm ? "Login" : "SignUp"}
          </h2>

          {!isLoginForm && (
            <>
              <input
                type="text"
                placeholder="First Name"
                className="input input-bordered w-full mt-4"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />

              <input
                type="text"
                placeholder="Last Name"
                className="input input-bordered w-full mt-4"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </>
          )}

          <input
            type="email"
            placeholder="Email"
            className="input input-bordered w-full mt-4"
            value={emailId}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="input input-bordered w-full mt-3"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && (
            <p className="text-red-500 text-sm mt-2 text-center">
              {error}
            </p>
          )}

          <button
            className="btn btn-primary w-full mt-4"
            onClick={isLoginForm ? handleLogin : handleSignUp}
          >
            {isLoginForm ? "Login" : "SignUp"}
          </button>

          <p
            className="text-center mt-4 cursor-pointer hover:underline"
            onClick={() => {
              setIsLoginForm((value) => !value);
              setError("");
            }}
          >
            {isLoginForm
              ? "New User? Signup here"
              : "Existing User? Login here"}
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
