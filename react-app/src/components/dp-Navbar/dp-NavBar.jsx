import React from "react";
import { NavLink } from "react-router-dom";
import LogoutButton from "../auth/LogoutButton";
import SignUpForm from "../auth/SignUpForm";
import LoginFormModal from "../LoginFormModal";
import Splash from "../Splash";

const NavBar = () => {
	return (
		<nav>
			<ul>
				<li>
					<NavLink to="/" end>
						<Splash />
					</NavLink>
				</li>
				<li>
					<NavLink to="/login" end>
						<LoginFormModal />
					</NavLink>
				</li>
				<li>
					<NavLink
						to="/sign-up"
						end
					>
						<SignUpForm />
					</NavLink>
				</li>
				<li>
					<NavLink to="/users" end>
						Users
					</NavLink>
				</li>
				<li>
					<LogoutButton />
				</li>
			</ul>
		</nav>
	);
};

export default NavBar;
