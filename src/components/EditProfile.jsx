
import { useState } from "react";
import UserCard from "./UserCard";
import { useDispatch } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
const EditProfile = ({ user }) => {
 const [firstName, setFirstName] = useState(user.firstName || "");
const [lastName, setLastName] = useState(user.lastName || "");
const [photoUrl, setPhotoUrl] = useState(user.photoUrl || "");
const [age, setAge] = useState(user.age || "");
const [gender, setGender] = useState(user.gender || "");
const [about, setAbout] = useState(user.about || "");
  const [error, setError] = useState("");
  const dispatch=useDispatch();
  const [showToast, setShowToast]=useState(false);


  const saveProfile=async()=>{
    try {
        const res=await axios.patch(BASE_URL+"profile/edit",{
            firstName,lastName,photoUrl,age,gender,about
        },
    {
        withCredentials:true
    });
    dispatch(addUser(res.data.data));
    setShowToast(true);
    setTimeout(()=>{
        setShowToast(false);
    },3000);
    } catch (err) {
        
    }
  }

  return (
    <div className="min-h-screen bg-base-300 flex justify-center items-start gap-10 py-10">

      {/* Edit Form */}
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">

          <h2 className="card-title justify-center text-2xl">
            Edit Profile
          </h2>

          <input
            type="text"
            placeholder="firstName"
            className="input input-bordered w-full mt-4"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />

          <input
            type="text"
            placeholder="lastName"
            className="input input-bordered w-full mt-3"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />

          <input
            type="text"
            placeholder="photoUrl"
            className="input input-bordered w-full mt-3"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />

          <input
            type="number"
            placeholder="age"
            className="input input-bordered w-full mt-3"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <input
            type="text"
            placeholder="gender"
            className="input input-bordered w-full mt-3"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          />

          <input
            type="text"
            placeholder="about"
            className="input input-bordered w-full mt-3"
            value={about}
            onChange={(e) => setAbout(e.target.value)}
          />

          {error && (
            <p className="text-red-500">{error}</p>
          )}

          <button className="btn btn-primary w-full mt-4" onClick={saveProfile}>
            Save Profile
          </button>

        </div>
      </div>

      {/* Live Preview */}
      <UserCard
        user={{
          firstName,
          lastName,
          photoUrl,
          age,
          gender,
          about
        }}
      />
   {showToast && (<div className="toast toast-top toast-center">
      <div className="alert alert-success">
        <span>Profile Saved  successfully.</span>
       </div>
    </div>)}
    </div>
    
  );
};

export default EditProfile;

