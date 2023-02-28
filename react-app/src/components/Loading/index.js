import { useEffect } from "react";
import { useHistory } from "react-router-dom";
import "./Loading.css";

const Loading = () => {
	const history = useHistory();

	//effects
	useEffect(() => {
		let timer = setTimeout(() => {
			history.push(`/notfound`);
		}, 5000);
		return () => {
			clearInterval(timer);
		};
	}, []);

	//return
	return (
		<div className="loading-container">
			<div className="circle"></div>
		</div>
	);
};

export default Loading;
