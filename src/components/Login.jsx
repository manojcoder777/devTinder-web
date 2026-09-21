import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { __DO_NOT_USE__ActionTypes } from "@reduxjs/toolkit";

const Login = () => {
  const [emailId, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName,setFirstName]=useState("");
  const [lastName,setLastName]=useState("");
  const [isLoginForm,setIsLoginForm]=useState(true);
  const [error,setError]=useState("");
  const dispatch=useDispatch();
  const navigate=useNavigate();

  const handleSignUp=async()=>{
    try {
      const res=await axios.post(BASE_URL+"signup",{firstName,lastName,emailId,password},{withCredentials:true});
      dispatch(addUser(res.data.data));
      return navigate("/profile");
    } catch (err) {
      //
    }
  }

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
            {isLoginForm?"Login":"SignUp"}
          </h2>

           {!isLoginForm && <><input
            type="text"
            placeholder="firstName"
            className="input input-bordered w-full mt-4"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

           <input
            type="text"
            placeholder="lastName"
            className="input input-bordered w-full mt-4"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          /></>}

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
            onClick={ isLoginForm ? handleLogin:handleSignUp}
          >
            {isLoginForm?"Login":"SignUp"}
          </button>
          <p className="" onClick={()=>setIsLoginForm((value)=> !value)}>{isLoginForm ? "New User ? Signup here ": "Existing User ? Login here"}</p>
        </div>
      </div>
    </div>
  );
};

export default Login;