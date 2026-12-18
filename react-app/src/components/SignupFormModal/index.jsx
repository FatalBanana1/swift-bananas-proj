// frontend/src/components/SignupFormPage/index.js
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useModal } from "../../context/Modal";
import * as sessionActions from "../../store/session";
import "./SignupForm.css";
import icon from "../../assets/bird-2.png";

function SignupFormModal() {
	const dispatch = useDispatch();
	const [email, setEmail] = useState("");
	const [username, setUsername] = useState("");
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [errors, setErrors] = useState({});
	const { closeModal } = useModal();
	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault();
		setErrors({});
		let err = {};
		// if (inputValue.trim() !== '') {

		if (
			firstName.length < 2 ||
			firstName.length > 20 ||
			firstName.trim() === ""
		) {
			err[
				"firstName"
			] = `First Name must be between 2 and 20 characters long!`;
		}
		if (
			lastName.length < 2 ||
			lastName.length > 20 ||
			lastName.trim() === ""
		) {
			err[
				"lastName"
			] = `Last Name must be between 2 and 20 characters long!`;
		}
		if (password.length < 6 || password.length > 20) {
			err[
				"password"
			] = `Password must be between 6 and 20 characters long!`;
		}
		if (
			username.length < 4 ||
			username.length > 20 ||
			username.trim() === ""
		) {
			err[
				"username"
			] = `Username must be between 4 and 20 characters long!`;
		}
		if (email.length < 4 || email.length > 20 || email.trim() === "") {
			err["email"] = `Email must be between 4 and 20 characters long!`;
		}
		if (!email.includes("@") || !email.includes(".")) {
			err["email"] = `Email address is incorrect!`;
		}
		if (password !== confirmPassword) {
			err["passwords"] =
				"Confirm Password field must be the same as the Password field";
		}

		if (Object.keys(err).length > 0) {
			setErrors(err);
		}

		if (Object.keys(err).length === 0) {
			dispatch(
				sessionActions.signUp({
					email,
					username,
					firstName,
					lastName,
					password,
				})
			)
				.then((res) => {
					if (res) {
						err = { ...err, ...res };
						setErrors(err);
						return;
					}

					closeModal();
					setErrors({});
					navigate("/home");
				});
		}
	};

	return (
		<div id="signup-container">
			<div className="sign-up-container">
				<div className="form-icon">
					<img className="image-logo spins" src={icon} />
				</div>
				<div className="signup-header-name">Sign Up</div>
			</div>

			{/* {errors.length === 0 ? null : (
				<div id="errors-list">
					<ul id="errors-list-signup">
						{errors.map((error) => (
							<div className="errors-li" key={error}>
								{`- ${error}`}
							</div>
						))}
					</ul>
				</div>
			)} */}

			<form className="signup-form" onSubmit={handleSubmit}>
				<div id="name" className="signup">
					<label>
						{errors && errors.firstName ? (
							<div>
								<div className="orange err">
									{errors.firstName}
								</div>
								<div className="transparent">.</div>
							</div>
						) : (
							<div>First Name</div>
						)}
						<input
							type="text"
							value={firstName}
							onChange={(e) => setFirstName(e.target.value)}
							required
							placeholder="Required"
						/>
					</label>
				</div>
				<div id="lastname" className="signup">
					<label>
						{errors && errors.lastName ? (
							<div>
								<div className="orange err">
									{errors.lastName}
								</div>
								<div className="transparent">.</div>
							</div>
						) : (
							<div>Last Name</div>
						)}
						<input
							type="text"
							value={lastName}
							onChange={(e) => setLastName(e.target.value)}
							required
							placeholder="Required"
						/>
					</label>
				</div>
				<div id="email" className="signup">
					<label>
						{errors && errors.email ? (
							<div>
								<div className="orange err">{errors.email}</div>
								<div className="transparent">.</div>
							</div>
						) : (
							<div>Email</div>
						)}
						<input
							type="text"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
							placeholder="Required"
						/>
					</label>
				</div>
				<div className="signup">
					<label>
						{errors && errors.username ? (
							<div>
								<div className="orange err">
									{errors.username}
								</div>
								<div className="transparent">.</div>
							</div>
						) : (
							<div>Username</div>
						)}
						<input
							type="text"
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							required
							placeholder="Required"
						/>
					</label>
				</div>

				<div className="signup">
					<label>
						<div className="row spacebetween orange">
							{errors && errors.password ? (
								<div>
									<div className="orange err">
										{errors.password}
									</div>
									<div className="transparent">.</div>
								</div>
							) : (
								<div>Password</div>
							)}
						</div>
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
							placeholder="Required"
						/>
					</label>
				</div>
				<div className="signup">
					<label className="col justifycenter">
						<div className="row spacebetween orange">
							{errors && errors.passwords ? (
								<div>
									<div className="orange err">
										{`Passwords do NOT match!`}
									</div>
									<div className="transparent">.</div>
								</div>
							) : (
								<div>Confirm Password</div>
							)}
						</div>
						<input
							type="password"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							required
							placeholder="Required"
						/>
					</label>
				</div>
				<button
					className="signup-button"
					id="submit-button"
					type="submit"
					onClick={handleSubmit}
				>
					Sign Up
				</button>
			</form>
		</div>
	);
}

export default SignupFormModal;
