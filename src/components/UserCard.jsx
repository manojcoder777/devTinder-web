import axios from "axios";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";
import { BASE_URL } from "../utils/constants";

const UserCard = ({ user }) => {
  const {_id,
    firstName,
    lastName,
    photoUrl,
    age,
    gender,
    about
  } = user;
  const dispatch=useDispatch();

  const handleSendRequest = async (status,userId)=>{
    try {
      const res=await axios.post(BASE_URL+"request/send/"+status+"/"+userId,{},{withCredentials:true});
      dispatch(removeUserFromFeed(userId));
    } catch (err) {
      //
    }
  }
  return (
    user&&
    <div className="card bg-base-300 w-96 shadow-sm">

      <figure className="h-80 bg-purple-500 flex items-center justify-center">
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={`${firstName} ${lastName}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-white text-7xl font-bold">
            {firstName?.charAt(0)}
          </div>
        )}
      </figure>

      <div className="card-body">

        <h2 className="card-title">
          {firstName} {lastName}
        </h2>

        {age && gender && (
          <p>
            {age}, {gender}
          </p>
        )}

        <p>{about}</p>

        <div className="card-actions justify-center my-4">
          <button className="btn btn-primary" onClick={()=>handleSendRequest("ignored",_id)}>
            Ignore
          </button>

          <button className="btn btn-secondary" onClick={()=>handleSendRequest("interested",_id)}>
            Interested
          </button>
        </div>

      </div>
    </div>
  );
};

export default UserCard;