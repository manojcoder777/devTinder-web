import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [emailId, setEmail] = useState("vijayalakshmi@gmail.com");
  const [password, setPassword] = useState("Vijayalakshmi@1975");
  const [error,setError]=useState("");
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const handleLogin = async () => {
    try {
      const response = await axios.post(
        BASE_URL+"login",
        {
          emailId,
          password,
        },
        {
          withCredentials: true,
        }
      );
      dispatch(addUser(response.data));
      return navigate("/feed");
    } catch (err) {
      setError(err.response.data);
      console.log("Login failed:"+err.message);
    }
  };

  return (
    <div className="min-h-screen bg-base-300 flex items-center justify-center">
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">

          <h2 className="card-title justify-center text-2xl">
            Login
          </h2>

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
          <p className="text-red-500">{error}</p>
          <button
            className="btn btn-primary w-full mt-4"
            onClick={handleLogin}
          >
            Login
          </button>

        </div>
      </div>
    </div>
  );
};

export default Login;