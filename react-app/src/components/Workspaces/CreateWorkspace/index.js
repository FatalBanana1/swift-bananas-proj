import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useHistory } from "react-router-dom";
import Loading from "../../Loading";
import "../../FullScreenModal/FullScreenModal.css";

export default function CreateWorkspace({ isOpen, onClose }) {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [errors, setErrors] = useState([]);
	if (!isOpen) {
		return null;
	}

	//effects
	// useEffect(() => {
	// 	// dispatch(thunk())
	// 	// 	.then(() => setIsLoaded(true))
	// 	// 	.catch(async () => {
	// 	// 		const data = await res;
	// 	// 		if (data.errors) {
	// 	// 			setErrors(data.errors);
	// 	// 		}
	// 	// 		// history.push("/notfound");
	// 	// 	});

	// 	setIsLoaded(true);
	// 	//return
	// 	return;
	// }, []);

	//selectors
	// const user = useSelector((state) => state.session.user);

	// loaded

	//return
	return (
		<div className="wk-modal">
			<div className="wk-ct">
				<h1>Create Your Workspace!</h1>
				<h2>Start a Project, using one of our Project Templates</h2>
				<div>Here's some example content for the modal.</div>
				<button onClick={onClose}>Close</button>
			</div>

			<div className="margin-top"></div>
		</div>
	);
}
