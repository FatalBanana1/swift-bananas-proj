import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import ProfileButton from "./ProfileButton";
import "./Navigation.css";
import WSpaceSearch from "../Search/WSpaceSearch";
import logo from "../../assets/bird-2.png";

function Navigation({ loaded }) {
	const user = useSelector((state) => state.session.user);
	// loaded = true;

	//return
	return (
		<div className="nav-container sp-bet ptop-10">
			<div id="nav-left-container">
				{user && user.id ? (
					<NavLink
						id="nav-title"
						exact
						to="/home"
						className="remove-color row"
					>
						<div className="swift-title">Swift</div>
						<img
							className="logo-image"
							src={logo}
							alt="Swift site logo"
						/>
					</NavLink>
				) : (
					<NavLink
						id="nav-title"
						exact
						to="/"
						className="remove-color row"
					>
						<div className="swift-title">Swift</div>
						<img
							className="logo-image"
							src={logo}
							alt="Swift site logo"
						/>
					</NavLink>
				)}
			</div>

			<div className="nav-mid row">
				<WSpaceSearch />
			</div>

			<div id="nav-right-container">
				<div id="dropdown">
					<div className="profile-container bkblue2">
						<ProfileButton user={user} />
					</div>
				</div>
			</div>
		</div>
	);
}

export default Navigation;
