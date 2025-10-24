import React, { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { useParams } from "react-router-dom";

export const People = () => {
    const { store, dispatch } = useGlobalReducer()
    const [person, setPerson] = useState({})
    const { uid } = useParams()
    useEffect(
        () => {
            // Fetching the detailed character data using the uid from the URL
            fetch(`https://www.swapi.tech/api/people/${uid}`)
                .then(resp => resp.json()) // converting the response to JSON
                .then(StarWarsInfo => {
                    console.log(StarWarsInfo.result.properties);// Logging the character info to check in dev tools
                    setPerson(StarWarsInfo.result.properties);// Storing the character's details in state
                })
                .catch(error => {
                    // Handling errors (like if the API is down or something goes wrong)
                    console.error("Error fetching StarWarsInfo:", error);
                })
        }, []) //Runs only once on first render
    return (
        <div className="text-center mt-5">
            <h1>{person.name}</h1>
            <div className="card mb-3" style={{ maxWidth: "auto" }}>
                <div className="row g-0">
                    <div className="col-md-4">
                        <img src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/people/${uid}.jpg?raw=true`} className="img-fluid rounded-start" alt="..." />
                    </div>
                    <div className="col-md-8">
                        <div className="card-body">
                            <h5 className="card-title">{person.name}</h5>
                            <p className="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                            <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
                        </div>
                    </div>
                </div>
                <div style={{ height: "2px", width: "auto", background: "red" }}></div>

                <div className="d-flex justify-content-around text-center mt-3 flex-wrap" style={{ color: "red" }}>
                    <div>
                        <div><strong>Name</strong></div>
                        <div>{person.name}</div>
                    </div>
                    <div>
                        <div><strong>Birth</strong></div>
                        <div>{person.birth_year}</div>
                    </div>
                    <div>
                        <div><strong>Gender</strong></div>
                        <div>{person.gender}</div>
                    </div>
                    <div>
                        <div><strong>Height</strong></div>
                        <div>{person.height}</div>
                    </div>
                    <div>
                        <div><strong>Skin Color</strong></div>
                        <div>{person.skin_color}</div>
                    </div>
                    <div>
                        <div><strong>Eye Color</strong></div>
                        <div>{person.eye_color}</div>
                    </div>
                </div>

            </div>
        </div>
    );
};

