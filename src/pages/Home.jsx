import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import { CharacterCard } from "../components/CharacterCard.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlanetCard } from "../components/PlanetCard.jsx";
import { VehicleCard } from "../components/VehicleCard.jsx";

export const Home = () => {

	const { store, dispatch } = useGlobalReducer()
	const [people, setPeople] = useState([])
	const [vehicles, setVehicles] = useState([])
	const [planets, setPlanets] = useState([])


	useEffect(() => {
		fetch("https://www.swapi.tech/api/people")
			.then(resp => resp.json())
			.then(dataObject => {
				let shortCharacters = dataObject.results
				console.log(shortCharacters)
				setPeople(shortCharacters)
			})
		fetch("https://www.swapi.tech/api/vehicles")
			.then(resp => resp.json())
			.then(dataObject => {
				let shortVehicles = dataObject.results
				console.log(shortVehicles)
				setVehicles(shortVehicles)
			})
		fetch("https://www.swapi.tech/api/planets")
			.then(resp => resp.json())
			.then(dataObject => {
				let shortPlanets = dataObject.results
				console.log(shortPlanets)
				setPlanets(shortPlanets)
			})
	}, [])

	return (
		<div>
			<h1 className="text-danger">Characters</h1>
			<div className="scroll-container d-flex text-center mt-5">
				{people.map((person) => <CharacterCard key={person.uid} id={person.uid} character={person} />)}
			</div>
			<h1 className="text-danger">Vehicles</h1>
			<div className="scroll-container d-flex text-center mt-5">
				{vehicles.map((vehicle) => <VehicleCard key={vehicle.uid} id={vehicle.uid} vehicle={vehicle} />)}
			</div>
			<h1 className="text-danger">Planets</h1>
			<div className="scroll-container d-flex text-center mt-5">
				{planets.map((planet) => <PlanetCard key={planet.uid} id={planet.uid} planet={planet} />)}
			</div>
		</div>
	);
	
};