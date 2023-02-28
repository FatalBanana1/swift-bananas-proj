// frontend/src/components/LoginFormModal/index.js
import { useState } from "react";
import * as sessionActions from "../../store/session";
import { useDispatch, useSelector } from "react-redux";
import { useModal } from "../../context/Modal";
import "./LoginForm.css";
import { Redirect } from "react-router-dom";
import { useHistory } from "react-router-dom";
import icon from "../../assets/bird-2.png";

function LoginFormModal(props) {
	const dispatch = useDispatch();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errors, setErrors] = useState([]);
	const { closeModal } = useModal();
	let history = useHistory();
	let propClass;
	const user = useSelector((state) => state.session.user);

	// if (props && props.link) {
	// 	propClass = `id = "start-grp-button"`;
	// }

	// const handleSubmit = (e) => {
	// 	e.preventDefault();
	// 	dispatch(sessionActions.login(email, password))
	// 		.then((data) => {
	// 			if (data && data.errors) {
	// 				setErrors(data.errors);
	// 				return;
	// 			}
	// 		})
	// 		.then(() => history.push("/home"))
	// 		.then(closeModal)
	// 		.catch(async (res) => {
	// 			console.log(`errororororossss`, res);
	// 			const data = await res.json();
	// 			if (data && data.errors) setErrors(data.errors);
	// 		});
	// };

	if (user) return <Redirect to="/home" />;

	const handleSubmit = async (e) => {
		e.preventDefault();
		const data = await dispatch(sessionActions.login(email, password));
		if (data) {
			setErrors(data);
			setTimeout(() => {
				setErrors([]);
			}, 6000);
		}
	};

	const demoSignin1 = (e) => {
		e.preventDefault();
		let email = "hammertime@gmail.com";
		let password = "password22";
		return dispatch(sessionActions.login(email, password))
			.then(closeModal)
			.then(() => history.push("/home"));
	};

	const demoSignin2 = (e) => {
		e.preventDefault();
		let email = "darkknight@gmail.com";
		let password = "password4";
		return dispatch(sessionActions.login(email, password))
			.then(closeModal)
			.then(() => history.push("/home"));
	};

	const demoSignin3 = (e) => {
		e.preventDefault();
		let email = "theoneandonly@gmail.com";
		let password = "password4";
		return dispatch(sessionActions.login(email, password))
			.then(closeModal)
			.then(() => history.push("/home"));
	};

	// console.log(`errrrrrr`, errors);

	return (
		<div id="login-container">
			<div className="form-icon">
				{/* <img className="image-logo fall" src={apple} /> */}
				<img className="image-logo spins" src={icon} />
			</div>

			<div className="signup-header-name lipurple3">Log In</div>

			<form
				className="login-form-container col aligncenter justifycenter blue1 mtop5"
				onSubmit={handleSubmit}
			>
				<div id="username">
					<label className="blue1 rem05">
						{errors && errors["email "] ? (
							<div className="errors orange rem05">
								{`Credentials do not match!`}
							</div>
						) : (
							<>Username or Email: </>
						)}
						<input
							type="text"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required
						/>
					</label>
				</div>

				<div id="password">
					<label className="blue1 rem05 mtop5">
						Password:
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required
						/>
					</label>
				</div>

				<button
					id="login-button"
					className="dkblue2 mtop-10"
					type="submit"
				>
					Log In
				</button>
			</form>

			<div className="users">
				<button
					className="users-button dropdown-buttons lipurple2"
					id="login-form-buttons"
					onClick={demoSignin1}
				>
					Demo User 1 (Owner)
				</button>
			</div>
			<div className="users">
				<button
					className="users-button dropdown-buttons lipurple2"
					id="login-form-buttons"
					onClick={demoSignin2}
				>
					Demo User 2 (Member)
				</button>
			</div>
			<div className="users">
				<button
					className="users-button dropdown-buttons lipurple2"
					id="login-form-buttons"
					onClick={demoSignin3}
				>
					Demo User 3 (View Only)
				</button>
			</div>
		</div>
	);
}

export default LoginFormModal;
