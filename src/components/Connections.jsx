import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/connectionSlice";

const Connections = () => {

    const connections = useSelector((store) => store.connections);
    const dispatch = useDispatch();

    const fetchConnections = async () => {
        try {
            const res = await axios.get(
                BASE_URL + "user/connections",
                { withCredentials: true }
            );

            dispatch(addConnections(res.data.data));

        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchConnections();
    }, []);

    if (!connections) return null;

    if (connections.length === 0) {
        return <h1 className="flex justify-center my-3">No Connections Found</h1>;
    }

    return (
        <div>
            <h1 className="font-bold text-2xl text-center">
                Connections
            </h1>

            {connections.map((connection) => {

                const {
                    _id,
                    firstName,
                    lastName,
                    photoUrl,
                    age,
                    gender,
                    about
                } = connection;

                return (
                    <div
                        key={_id}
                        className="flex m-4 p-4 rounded-lg bg-base-300"
                    >
                        <div>
                            <img
                                src={photoUrl}
                                className="w-20 h-20 rounded-full"
                                alt="photo"
                            />
                        </div>

                        <div className="text-left mx-4">
                            <h2 className="font-bold text-xl">
                                {firstName + " " + lastName}
                            </h2>

                            {age && gender && (
                                <p>
                                    {age + ", " + gender}
                                </p>
                            )}

                            <p>{about}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Connections;