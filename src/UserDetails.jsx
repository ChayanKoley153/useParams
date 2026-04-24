import React from "react";
import { Link, useParams } from "react-router-dom";
import useFetch from "./fetchApi/usefetch";
import { endPoints } from "../api/endPoints";



const UserDetails = () => {
    const { id } = useParams();

    const { data: user, loading, error } = useFetch(endPoints.USER_BY_ID(id));

    if (loading) return <h2>Loading...</h2>;
    if (error) return <h2>{error}</h2>;

    return (
        <>
            <div style={{ margin: "20px"}}>
            <h2>User Details</h2>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Phone:</strong> {user?.phone}</p>
            <p><strong>Website:</strong> {user?.website}</p>
            <Link to={"/"}>
                <button>Back</button>
            </Link>
        </div>
        </>
    );
};

export default UserDetails;