import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink, useHistory } from "react-router-dom";
import Loading from "../Loading";
import "./NotFoundPage.css";

export default function NotFoundPage({ loaded }) {
	// const history = useHistory();
	// const [isLoaded, setIsLoaded] = useState(false);
	// const user = useSelector((state) => state.session.user);
	// useEffect(() => {
	// 	if (user && user.id) {
	// 		setTimeout(() => {
	// 			history.push("/home");
	// 		}, 1000);
	// 	} else {
	// 		setTimeout(() => {
	// 			history.push("/");
	// 		}, 1000);
	// 	}
	// }, [user.id]);

	// if (!loaded) {
	// 	setIsLoaded(true);
	// 	history.push(`/notfound`);
	// } else {
	return (
		<>
			<div className="notfound-container">
				404 Error: These are'nt the droids you're looking for!
				{/* <div className="circle mtop-10"></div> */}
				<NavLink className="mtop15 underline" to={`/home`}>
					Go Back to Home Page Here
				</NavLink>
			</div>
		</>
	);
}
// }
