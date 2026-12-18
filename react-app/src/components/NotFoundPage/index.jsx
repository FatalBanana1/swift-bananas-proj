import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import Loading from "../Loading";
import "./NotFoundPage.css";
import banana from "../../assets/suuper-b.png";

export default function NotFoundPage({ loaded }) {
	// const navigate = useNavigate();
	// const [isLoaded, setIsLoaded] = useState(false);
	// const user = useSelector((state) => state.session.user);
	// useEffect(() => {
	// 	if (user && user.id) {
	// 		setTimeout(() => {
	// 			navigate("/home");
	// 		}, 1000);
	// 	} else {
	// 		setTimeout(() => {
	// 			navigate("/");
	// 		}, 1000);
	// 	}
	// }, [user.id]);

	// if (!loaded) {
	// 	setIsLoaded(true);
	// 	navigate(`/notfound`);
	// } else {
	return (
		<div className="notfound-container">
			<img className="homebanana mbottom5" src={banana} alt="sad banana"></img>
			404 Error: These are'nt the droids you're looking for!
			{/* <div className="circle mtop-10"></div> */}
			<NavLink className="mtop15 underline" to={`/home`}>
				Go Back to Home
			</NavLink>
		</div>
	);
}
// }
