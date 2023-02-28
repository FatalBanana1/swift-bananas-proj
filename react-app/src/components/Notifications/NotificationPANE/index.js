import Loading from "../Loading";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useHistory } from "react-router-dom";

export default function NotificationPANE() {
	let dispatch = useDispatch();
	//states
	const [isLoaded, setIsLoaded] = useState(false);
	const [errors, setErrors] = useState([]);

	//effects
	useEffect(() => {
		// dispatch(thunk())
		// 	.then(() => setIsLoaded(true))
		// 	.catch(async () => {
		// 		const data = await res;
		// 		if (data.errors) {
		// 			setErrors(data.errors);
		// 		}
		// 		// history.push("/notfound");
		// 	});

		setIsLoaded(true);
		//return
		return;
	}, []);

	//selectors
	const user = useSelector((state) => state.session.user);

	// loaded
	if (isLoaded && user) {
		//return
		return (
			<div className="ct">
				<div className="mtop-10">Notifications</div>

				{/* {Object.values<div key={1} className="mtop-10 rem07">Notifications</div>} */}

				<div className="margin-top"></div>
			</div>
		);
	} else return <Loading />;
}
