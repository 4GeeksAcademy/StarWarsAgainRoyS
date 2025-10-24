import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { Link } from "react-router-dom";



export const VehicleCard = (props) => {
    const { store, dispatch } = useGlobalReducer()

    return (
        <div className="text-center mt-5">
            <div className="container">
                <div className="">
                    <div className="card" style={{ width: 18 + "rem" }}>
                        <img src={`https://github.com/breatheco-de/swapi-images/blob/master/public/images/vehicles/${props.id}.jpg?raw=true`} className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">{props.vehicle.name}</h5>
                            <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                            <Link to={"/vehicles/" + props.id}>
                                <button className="btn btn-danger">Learn more info!</button>
                            </Link>
                            	<button
								onClick={() => {
									const alreadyFavorite = store.favorites.some(
										(item) => item.name === props.vehicle.name
									);

									if (!alreadyFavorite) {
										dispatch({
											type: "add_favorite",
											payload: {
												name: props.vehicle.name,
												uid: props.id,
												url: props.vehicle.url,
												type: "vehicles",
											},
										});
									}
								}}
								className="btn btn-warning ms-2 fa-regular fa-heart">
							</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
};