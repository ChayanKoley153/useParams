import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import useFetch from './fetchApi/usefetch';

const Home = () => {
    const { id } = useParams();

    const { data:user, loading, error } = useFetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    );

    if (loading) return <h2>Loading...</h2>;
    if (error) return <h2>{error}</h2>;

    return (
        <div>
            <h2>User Details:</h2>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <p><strong>Phone:</strong> {user?.phone}</p>
            <p><strong>Website:</strong> {user?.website}</p>
        </div>
    )
}

export default Home;
