// footer

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import "./Footer.css";
import { removeAllSearch } from "../../store/search";
import Loading from "../Loading";

function Footer({ isLoaded }) {
	const user = useSelector((state) => state.session.user);

	//return

	let dispatch = useDispatch();

	const clickHandlerGroups = () => {
		dispatch(removeAllSearch());
	};
	const clickHandlerEvents = () => {
		dispatch(removeAllSearch());
	};

	if (isLoaded) {
		return (
			<div className="footer-container">
				<div className="footer-header">
					<div className="footer-col">
						<div className="footer-title">Your Account</div>
						<NavLink end to="/" id="footer-links">
							Front Page
						</NavLink>

						{user && (
							<NavLink
								end
								to="/home"
								id="footer-links"
								onClick={clickHandlerEvents}
							>
								Home
							</NavLink>
						)}
					</div>

					{user && (
						<div className="footer-col">
							<div className="footer-title">Swift</div>
							<NavLink
								end
								to="/workspaces/user"
								id="footer-links"
								onClick={clickHandlerGroups}
							>
								Workspaces
							</NavLink>

							<NavLink
								end
								to="/workspaces/favs"
								id="footer-links"
								onClick={clickHandlerEvents}
							>
								Favorites
							</NavLink>
						</div>
					)}

					<div className="footer-col">
						<div className="footer-title">Discover</div>
						<a
							id="footer-links-wr"
							href="https://wasiqr-portfolio.onrender.com/"
							target="_blank"
						>
							Wasiq Rashid
						</a>
						<a
							id="footer-links"
							href="https://www.linkedin.com/in/wasiq-rashid-3164b2258/"
							target="_blank"
						>
							Linkedin
						</a>
						<a
							href="https://github.com/FatalBanana1"
							id="footer-links"
							target="_blank"
						>
							GitHub
						</a>
						<a
							href="https://www.youtube.com/@leetwh"
							id="footer-links"
							target="_blank"
						>
							Youtube
						</a>
					</div>
				</div>

				<div className="footer-end-container">
					<div className="spacer-footer">2023 Swift</div>

					<div className="last-footer-line">
						<a
							href="https://wasiqr-portfolio.onrender.com/"
							id="footer-links-wr"
							className="spacer-footer"
							target="_blank"
						>
							Made By Wasiq Rashid
						</a>

						<div className="spacer-footer">
							Tech Stack • PostgreSQL • Python • Flask •
							SQLAlchemy • Flask-Alembic • React • Redux • Node.js
						</div>
					</div>
				</div>
			</div>
		);
	} else return <Loading />;
}

export default Footer;
