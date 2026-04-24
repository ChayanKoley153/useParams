import React from "react";
import { Link } from "react-router-dom";
import useFetch from "./fetchApi/usefetch";
import { endPoints } from "../api/endPoints";

const Home = () => {
    const { data: users, loading, error } = useFetch(endPoints.USERS);

    if (loading) return <h2 className="text-center mt-5">Loading...</h2>;
    if (error) return <h2 className="text-center text-danger">{error}</h2>;

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">All Users</h2>

            <table className="table table-bordered table-hover table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>
                                <Link to={`/user/${user.id}`}>
                                    <button className="btn btn-primary btn-sm">
                                        View Details
                                    </button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Home;