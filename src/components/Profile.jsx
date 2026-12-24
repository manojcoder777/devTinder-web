
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import EditProfile from "./EditProfile";
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";

const Profile = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();

  const getProfile = async () => {
    try {
      const res = await axios.get(BASE_URL + "profile/view", {
        withCredentials: true,
      });

      dispatch(addUser(res.data));
    } catch (err) {
      console.error(
        "Error fetching profile:",
        err.response?.data || err.message
      );
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  if (!user) {
    return (
      <h2 className="text-center mt-10">
        Loading profile...
      </h2>
    );
  }

  return (
    <div>
      <EditProfile user={user} />
    </div>
  );
};

export default Profile;
