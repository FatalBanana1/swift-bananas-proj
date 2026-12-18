// frontend/src/components/Navigation/ProfileButton.js
import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import * as sessionActions from "../../store/session";
import OpenModalButton from "../OpenModalButton";
import LoginFormModal from "../LoginFormModal";
import SignupFormModal from "../SignupFormModal";
import { useModal } from "../../context/Modal";
import "./ProfileButton.css";
import { NavLink, useNavigate } from "react-router-dom";
import baseImage from "../../assets/yeti.png";

function ProfileButton({ user }) {
	const dispatch = useDispatch();
	let navigate = useNavigate();
	const [showMenu, setShowMenu] = useState(false);
	const ulRef = useRef();
	const { closeModal } = useModal();

	const openMenu = () => {
		if (showMenu) return;
		setShowMenu(true);
	};

	useEffect(() => {
		if (!showMenu) return;
		const closeMenu = (e) => {
			if (!ulRef.current.contains(e.target)) {
				setShowMenu(false);
			}
		};
		document.addEventListener("click", closeMenu);
		return () => {
			document.removeEventListener("click", closeMenu);
			setShowMenu(false);
		};
	}, [showMenu, dispatch]);

	const closeMenu = () => setShowMenu(false);

	const logout = (e) => {
		e.preventDefault();
		dispatch(sessionActions.logout());
		closeMenu();
		navigate("/");
	};

	const demoSignin1 = (e) => {
		e.preventDefault();
		let email = "hammertime@gmail.com";
		let password = "password22";
		return dispatch(sessionActions.login(email, password))
			.then(closeModal)
			.then(() => navigate("/home"));
	};
	const demoSignin2 = (e) => {
		e.preventDefault();
		let email = "hammertime@gmail.com";
		let password = "password22";
		return dispatch(sessionActions.login(email, password))
			.then(closeModal)
			.then(() => navigate("/home"));
	};
	const demoSignin3 = (e) => {
		e.preventDefault();
		let email = "hammertime@gmail.com";
		let password = "password22";
		return dispatch(sessionActions.login(email, password))
			.then(closeModal)
			.then(() => navigate("/home"));
	};

	const fadeout = () => {
		if (showMenu) {
			closeMenu();
		}
	};

	const ulClassName =
		"profile-dropdown dkblue2 anterior" + (showMenu ? "" : " hidden");

	return (
		<>
			{user && user.id ? (
				<div className="button-container pointer">
					<div className="profile-button" onClick={openMenu}>
						{user.avatar ? (
							<img src={user.avatar} id="nav-members-img" />
						) : (
							<img
								src={baseImage}
								className="baseImage"
								alt="avatar"
							/>
						)}
					</div>
				</div>
			) : (
				<div className="no-user-container pointer">
					<div className="no-user">
						<div className="users">
							<OpenModalButton
								buttonText="Log In"
								onButtonClick={closeMenu}
								modalComponent={<LoginFormModal />}
							/>
						</div>
					</div>
					<div className="no-user">
						<div className="users">
							<OpenModalButton
								buttonText="Sign Up"
								onButtonClick={closeMenu}
								modalComponent={<SignupFormModal />}
							/>
						</div>
					</div>

					<div className="profile-button">
						{showMenu ? (
							<img
								onClick={openMenu}
								className="baseImage"
								src={baseImage}
								alt="up arrow"
							/>
						) : (
							<img
								onClick={openMenu}
								className="baseImage"
								src={baseImage}
								alt="down arrow"
							/>
						)}
					</div>
				</div>
			)}

			<div className={`bk-black-profile ${ulClassName}`} ref={ulRef}>
				{user && user.id ? (
					<div className="col spacebetween">
						<div className="profile-ct">
							<div className="row spacebetween">
								<div className="nav-details your-profile">
									Your Profile
								</div>
								<div className="profile-button">
									<img
										src={user.avatar}
										id="nav-members-img"
										className="pointer fadeout"
										onClick={fadeout}
									/>
								</div>
							</div>

							<div className="nav-details nav-border">
								<div className="rem05">{`Name`}</div>
								<div className="rem07">
									{`${user.first_name} ${user.last_name}`}
								</div>
							</div>

							<div className="nav-details nav-border mtop5">
								<div className="row spacebetween">
									<div className="rem05">{`Username`}</div>
									<NavLink
										to="/home"
										className="rem05"
									>{`Home`}</NavLink>
								</div>

								<div className="rem07">{`${user.username}`}</div>
							</div>

							<div className="nav-details nav-border mtop5">
								<div className="row spacebetween">
									<div className="rem05">{`Email`}</div>
									<NavLink
										to="/workspaces/favs"
										className="rem05"
									>{`Favorite Workspaces`}</NavLink>
								</div>

								<div className="rem07">{`${user.email}`}</div>
							</div>
						</div>
						<div className="nav-details mtop5">
							<div
								id="nav-details-log-out"
								className="pointer"
								onClick={logout}
							>
								Log Out
							</div>
						</div>
					</div>
				) : (
					<>
						<div className="no-user-pic">
							<div className="profile-button">
								<img
									src={baseImage}
									id="nav-members-img"
									className="pointer fadeout"
									onClick={fadeout}
								/>
							</div>
						</div>

						<div className="textcenter mtop5">
							Login to your Account
						</div>
						<li className="users mtop5 textcenter">
							<OpenModalButton
								props="login-btns small-drop"
								buttonText="Log In"
								onButtonClick={closeMenu}
								modalComponent={<LoginFormModal />}
							/>
						</li>

						<div className="textcenter mtop15">
							Create your Account
						</div>
						<li className="users mtop5 textcenter">
							<OpenModalButton
								props="login-btns small-drop"
								buttonText="Sign Up"
								onButtonClick={closeMenu}
								modalComponent={<SignupFormModal />}
							/>
						</li>

						{/* <div className="users">
							<button
								className="login-btns small-drop"
								onClick={demoSignin1}
							>
								Demo User (Admin)
							</button>
						</div>
						<div className="users">
							<button
								className="login-btns small-drop"
								onClick={demoSignin2}
							>
								Demo User (Member)
							</button>
						</div>
						<div className="users">
							<button
								className="login-btns small-drop"
								onClick={demoSignin3}
							>
								Demo User (Non-member)
							</button>
						</div> */}
					</>
				)}
			</div>
		</>
	);
}

export default ProfileButton;
