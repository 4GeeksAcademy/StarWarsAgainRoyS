import React, { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useParams } from "react-router-dom";

export const Vehicles = () => {
    const { store, dispatch } = useGlobalReducer()
    const [vehicle, setVehicles] = useState({})
    const { uid } = useParams()
    useEffect(
        () => {
            // Fetching the detailed character data using the uid from the URL
            fetch(`https://www.swapi.tech/api/vehicles/${uid}`)
                .then(resp => resp.json()) // converting the response to JSON
                .then(StarWarsInfo => {
                    console.log(StarWarsInfo.result.properties);// Logging the character info to check in dev tools
                    setVehicles(StarWarsInfo.result.properties);// Storing the character's details in state
                })
                .catch(error => {
                    // Handling errors (like if the API is down or something goes wrong)
                    console.error("Error fetching StarWarsInfo:", error);
                })
        }, []) //Runs only once on first render
    return (
        <div className="text-center mt-5">
            <h1>{vehicle.name}</h1>
            <div className="card mb-3" style={{ maxWidth: "auto" }}>
                <div className="row g-0">
                    <div className="col-md-4">
                        <img src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/vehicles/${uid}.jpg?raw=true`} class="img-fluid rounded-start" alt="..." />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title">{vehicle.name}</h5>
                            <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                            <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{ height: "2px", width: "auto", background: "red" }}></div>

            <div className="d-flex justify-content-around text-center mt-3 flex-wrap" style={{ color: "red" }}>
                <div>
                    <div><strong>Name</strong></div>
                    <div>{vehicle.name}</div>
                </div>
                <div>
                    <div><strong>Model</strong></div>
                    <div>{vehicle.model}</div>
                </div>
                <div>
                    <div><strong>Vehicle Class</strong></div>
                    <div>{vehicle.vehicle_class}</div>
                </div>
                <div>
                    <div><strong>Crew</strong></div>
                    <div>{vehicle.crew}</div>
                </div>
                <div>
                    <div><strong>Passengers</strong></div>
                    <div>{vehicle.passengers}</div>
                </div>
            </div>

        </div>
    );
};

