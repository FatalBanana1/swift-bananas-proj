import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Loading from "../../Loading";

export default function Profile() {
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
		// 		// navigate("/notfound");
		// 	});

		setIsLoaded(true);
		//return
		return;
	}, []);

	//selectors
	const user = useSelector((state) => state.session.user);

	// loaded
	if (isLoaded) {
		//return
		return (
			<div className="ct">
				<div className="mtop-10">New component!</div>
				<div className="margin-top"></div>
			</div>
		);
	} else return <Loading />;
}
