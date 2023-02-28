import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useHistory } from "react-router-dom";
import Colors from "../Colors";
import Loading from "../Loading";
import "./Splash.css";

export default function Splash() {
	// const [isLoaded, setIsLoaded] = useState(false);
	// const history = useHistory();
	// const user = useSelector((state) => state.session.user);

	// useEffect(() => {
	// 	// setTimeout(() => {
	// 	// 	if (user) {
	// 	// 		history.push("/home");
	// 	// 	}
	// 	// }, 3000);
	// }, []);

	//return
	return (
		<div className="splash-container">
			<div className="splash aa">
				Improve your workflow by tracking your projects and taking
				notes!
			</div>

			<div className="splash bb">Work smarter not harder!</div>

			<div className="splash cc">
				Save your information to our system and access it anywhere!
			</div>

			<div className="splash dd">
				Add your team members to your workspaces.
			</div>

			<div className="splash ee">
				Get started even faster with our prebuilt templates designed for
				your everyday needs.
			</div>

			<div className="splash ff">
				Swift - Helping you achieve anything you set your mind to!
			</div>
		</div>
	);
}
