// frontend/src/components/LoginFormModal/index.js
import { useState } from "react";
import * as sessionActions from "../../store/session";
import { useDispatch } from "react-redux";
import { useModal } from "../../context/Modal";
import "./LoginForm.css";
import { useNavigate } from "react-router-dom";
import icon from "../../assets/bird-2.png";

function LoginFormModal() {
	const dispatch = useDispatch();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errors, setErrors] = useState({});
	const { closeModal } = useModal();
	const navigate = useNavigate();

	const signIn = async (address, secret) => {
		try {
			const result = await dispatch(sessionActions.login(address, secret));
			if (result) {
				setErrors({ message: result.email || result.password || "Unable to log in. Please try again." });
				return;
			}
			closeModal();
			navigate("/home");
		} catch {
			setErrors({ message: "Could not reach Swift. Check that the server is running." });
		}
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		return signIn(email, password);
	};
	const demoSignin1 = () => signIn("hammertime@gmail.com", "password22");
	const demoSignin2 = () => signIn("darkknight@gmail.com", "password4");
	const demoSignin3 = () => signIn("theoneandonly@gmail.com", "password4");
	const demoSignin4 = () => signIn("dwigt@gmail.com", "password222");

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
				<div className="form-names" id="username">
					<label className="rem05 mtop5">
						{errors.message ? (
							<div className="errors orange rem05">
								{errors.message}
							</div>
						) : (
							<div>Email</div>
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
					<label className="form-names rem05 mtop15">
						<div>Password</div>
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

			<div className="users mtop10">
				<button
					className="users-button dropdown-buttons white"
					id="login-form-buttons"
					onClick={demoSignin1}
				>
					Demo User 1 (Owner)
				</button>
			</div>

			<div className="users">
				<button
					className="users-button dropdown-buttons white"
					id="login-form-buttons"
					onClick={demoSignin2}
				>
					Demo User 2 (Edit)
				</button>
			</div>

			<div className="users">
				<button
					className="users-button dropdown-buttons white"
					id="login-form-buttons"
					onClick={demoSignin3}
				>
					Demo User 3 (View Only)
				</button>
			</div>

			<div className="users">
				<button
					className="users-button dropdown-buttons white"
					id="login-form-buttons"
					onClick={demoSignin4}
				>
					Demo User 4 (Dwigt)
				</button>
			</div>
		</div>
	);
}

export default LoginFormModal;
