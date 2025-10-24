import { Link } from "react-router-dom";
import storeReducer from "../store";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
	const { store, dispatch } = useGlobalReducer()

	return (
		<nav className="navbar navbar-light bg-light">
			<div className="container">
				<Link to="/">
					<span className="navbar-brand mb-0 h1">STARWARS</span>
				</Link>
				<div className="ml-auto">
					<Link to="/demo">
						<button className="btn btn-primary">Check the Context in action</button>
					</Link>
				</div>
				<div className="dropdown">
					<button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
						Favorites
					</button>
					<ul className="dropdown-menu">
						{store.favorites.map((favorite) => {
							return (<li><Link to={
								favorite.type === "people" ? `/people/${favorite.uid}` :
									favorite.type === "planets" ? `/planets/${favorite.uid}` :
										`vehicles/${favorite.uid}`
							}>
								{favorite.name}
							</Link><button className="delete-btn justify-content-between 6px mt-1" onClick={()=> dispatch({
								type:"delete_favorite",
								payload: {removeUrl: favorite.url}
							})}>🗑️</button></li>)
						})}

					</ul>
				</div>
			</div>
		</nav>
	);
};